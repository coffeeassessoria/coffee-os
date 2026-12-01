<?php
// Núcleo das licenças do Coffee OS (PHP 8 + SQLite). Só define funções; nada roda ao incluir.
declare(strict_types=1);

const ALFABETO_CHAVE = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'; // Crockford: sem I, L, O, U

function cfg(?string $k = null)
{
    static $c = null;
    if ($c === null) {
        // Padrão Hostinger: domains/<dominio>/public_html/licenca/lib -> domains/<dominio>/coffee-licenca/config.php
        $arq = getenv('COFFEE_LICENCA_CONFIG') ?: dirname(__DIR__, 3) . '/coffee-licenca/config.php';
        if (!is_file($arq)) {
            throw new RuntimeException('config.php não encontrado');
        }
        $c = require $arq;
    }
    return $k === null ? $c : ($c[$k] ?? null);
}

function responder(int $status, array $corpo): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($corpo, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

// ---------- chaves ----------
function gerar_chave(): string
{
    $b = random_bytes(20);
    $s = '';
    for ($i = 0; $i < 20; $i++) {
        $s .= ALFABETO_CHAVE[ord($b[$i]) & 31];
    }
    return 'COFFEE-' . implode('-', str_split($s, 4));
}

function normalizar_chave($v): ?string
{
    if (!is_string($v)) return null;
    $c = strtoupper((string) preg_replace('/\s+/', '', $v));
    return preg_match('/^COFFEE(-[0-9A-HJKMNP-TV-Z]{4}){5}$/', $c) ? $c : null;
}

function hash_chave(string $chave): string
{
    return hash('sha256', $chave);
}

// ---------- banco ----------
function db(): PDO
{
    static $p = null;
    if ($p) return $p;
    $p = new PDO('sqlite:' . cfg('banco'));
    $p->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $p->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $p->exec('PRAGMA busy_timeout = 5000; PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
    $p->exec(<<<SQL
        CREATE TABLE IF NOT EXISTS licencas (
          id INTEGER PRIMARY KEY,
          chave_hash TEXT NOT NULL UNIQUE,
          email TEXT NOT NULL,
          status TEXT NOT NULL DEFAULT 'ativa' CHECK (status IN ('ativa','revogada')),
          max_maquinas INTEGER NOT NULL DEFAULT 2,
          origem TEXT NOT NULL DEFAULT 'manual',
          stripe_sessao TEXT UNIQUE,
          stripe_pagamento TEXT,
          stripe_assinatura TEXT,
          stripe_cliente TEXT,
          email_enviado INTEGER NOT NULL DEFAULT 0,
          motivo_revogacao TEXT,
          criada_em TEXT NOT NULL,
          revogada_em TEXT
        );
        CREATE INDEX IF NOT EXISTS licencas_pagamento ON licencas (stripe_pagamento);
        CREATE INDEX IF NOT EXISTS licencas_assinatura ON licencas (stripe_assinatura);
        CREATE INDEX IF NOT EXISTS licencas_email ON licencas (email);
        CREATE TABLE IF NOT EXISTS ativacoes (
          licenca_id INTEGER NOT NULL REFERENCES licencas (id) ON DELETE CASCADE,
          maquina TEXT NOT NULL,
          primeira_vez TEXT NOT NULL,
          ultima_vez TEXT NOT NULL,
          PRIMARY KEY (licenca_id, maquina)
        );
        SQL);
    $colunas = array_column($p->query('PRAGMA table_info(licencas)')->fetchAll(), 'name');
    if (!in_array('stripe_cliente', $colunas, true)) { // banco criado antes da assinatura anual
        $p->exec('ALTER TABLE licencas ADD COLUMN stripe_cliente TEXT');
    }
    $p->exec('CREATE INDEX IF NOT EXISTS licencas_cliente ON licencas (stripe_cliente)');
    return $p;
}

function agora(): string
{
    return gmdate('Y-m-d\TH:i:s\Z');
}

function criar_licenca(string $email, string $origem, array $stripe = [], ?int $maquinas = null): array
{
    $chave = gerar_chave();
    $st = db()->prepare('INSERT INTO licencas (chave_hash, email, origem, max_maquinas, stripe_sessao, stripe_pagamento, stripe_assinatura, stripe_cliente, criada_em)
                         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
    $st->execute([hash_chave($chave), strtolower($email), $origem, $maquinas ?? (int) (cfg('max_maquinas') ?? 2),
        $stripe['sessao'] ?? null, $stripe['pagamento'] ?? null, $stripe['assinatura'] ?? null, $stripe['cliente'] ?? null, agora()]);
    return ['id' => (int) db()->lastInsertId(), 'chave' => $chave];
}

/** Confere a chave e registra o computador numa transação. Devolve 'OK' ou o código do erro. */
function ativar_licenca(string $chave, string $maquina): string
{
    $p = db();
    $p->exec('BEGIN IMMEDIATE');
    try {
        $st = $p->prepare('SELECT id, status, max_maquinas FROM licencas WHERE chave_hash = ?');
        $st->execute([hash_chave($chave)]);
        $l = $st->fetch();
        $r = 'OK';
        if (!$l) {
            $r = 'CHAVE_INVALIDA';
        } elseif ($l['status'] !== 'ativa') {
            $r = 'CHAVE_REVOGADA';
        } else {
            $up = $p->prepare('UPDATE ativacoes SET ultima_vez = ? WHERE licenca_id = ? AND maquina = ?');
            $up->execute([agora(), $l['id'], $maquina]);
            if ($up->rowCount() === 0) {
                $n = $p->prepare('SELECT COUNT(*) FROM ativacoes WHERE licenca_id = ?');
                $n->execute([$l['id']]);
                if ((int) $n->fetchColumn() >= (int) $l['max_maquinas']) {
                    $r = 'LIMITE_MAQUINAS';
                } else {
                    $p->prepare('INSERT INTO ativacoes (licenca_id, maquina, primeira_vez, ultima_vez) VALUES (?, ?, ?, ?)')
                        ->execute([$l['id'], $maquina, agora(), agora()]);
                }
            }
        }
        $p->exec('COMMIT');
        return $r;
    } catch (Throwable $e) {
        $p->exec('ROLLBACK');
        throw $e;
    }
}

function revogar(string $campo, string $valor, string $motivo): int
{
    if (!in_array($campo, ['stripe_pagamento', 'stripe_assinatura', 'stripe_cliente', 'email'], true)) {
        throw new InvalidArgumentException('campo');
    }
    $st = db()->prepare("UPDATE licencas SET status = 'revogada', revogada_em = ?, motivo_revogacao = ? WHERE $campo = ? AND status = 'ativa'");
    $st->execute([agora(), $motivo, $campo === 'email' ? strtolower($valor) : $valor]);
    return $st->rowCount();
}

// ---------- Stripe ----------
function verificar_assinatura_stripe(string $corpo, ?string $cabecalho, string $segredo, ?int $agora = null, int $tolerancia = 300): bool
{
    if (!$cabecalho || $segredo === '') return false;
    $t = null;
    $v1 = [];
    foreach (explode(',', $cabecalho) as $parte) {
        [$k, $v] = array_pad(explode('=', trim($parte), 2), 2, '');
        if ($k === 't') $t = $v;
        elseif ($k === 'v1') $v1[] = $v;
    }
    if ($t === null || !ctype_digit($t) || !$v1) return false;
    if (abs(($agora ?? time()) - (int) $t) > $tolerancia) return false;
    $esperado = hash_hmac('sha256', $t . '.' . $corpo, $segredo);
    foreach ($v1 as $s) {
        if (hash_equals($esperado, $s)) return true;
    }
    return false;
}

function _id($v): ?string
{
    if (is_string($v) && $v !== '') return $v;
    if (is_array($v) && isset($v['id']) && is_string($v['id'])) return $v['id'];
    return null;
}

/** Traduz um evento do Stripe em ação ('criar' ou 'revogar') ou null. */
function decidir_evento(array $ev): ?array
{
    $o = $ev['data']['object'] ?? [];
    if (!is_array($o)) return null;
    switch ($ev['type'] ?? '') {
        case 'checkout.session.completed':
        case 'checkout.session.async_payment_succeeded':
            if (!in_array($o['payment_status'] ?? '', ['paid', 'no_payment_required'], true)) return null;
            $email = $o['customer_details']['email'] ?? $o['customer_email'] ?? null;
            if (!is_string($email) || !filter_var($email, FILTER_VALIDATE_EMAIL) || empty($o['id'])) return null;
            return ['tipo' => 'criar', 'email' => strtolower($email), 'sessao' => (string) $o['id'],
                'pagamento' => _id($o['payment_intent'] ?? null), 'assinatura' => _id($o['subscription'] ?? null),
                'cliente' => _id($o['customer'] ?? null)];
        case 'charge.refunded':
            // Só reembolso total. Na assinatura anual o pagamento não fica na sessão do checkout,
            // então o cliente do Stripe serve de segunda referência.
            if (empty($o['refunded']) || !_id($o['payment_intent'] ?? null)) return null;
            return ['tipo' => 'revogar', 'campo' => 'stripe_pagamento', 'valor' => _id($o['payment_intent']), 'motivo' => 'reembolso',
                'cliente' => _id($o['customer'] ?? null)];
        case 'charge.dispute.created':
            if (!_id($o['payment_intent'] ?? null)) return null;
            return ['tipo' => 'revogar', 'campo' => 'stripe_pagamento', 'valor' => _id($o['payment_intent']), 'motivo' => 'contestacao'];
        case 'customer.subscription.deleted':
            if (empty($o['id'])) return null;
            return ['tipo' => 'revogar', 'campo' => 'stripe_assinatura', 'valor' => (string) $o['id'], 'motivo' => 'assinatura_cancelada'];
    }
    return null;
}

function aplicar_acao(array $a): array
{
    if ($a['tipo'] === 'revogar') {
        $n = revogar($a['campo'], $a['valor'], $a['motivo']);
        if ($n === 0 && !empty($a['cliente'])) $n = revogar('stripe_cliente', $a['cliente'], $a['motivo']);
        return ['revogadas' => $n];
    }
    $st = db()->prepare('SELECT id FROM licencas WHERE stripe_sessao = ?');
    $st->execute([$a['sessao']]);
    if ($st->fetch()) return ['duplicado' => true]; // o Stripe pode reenviar o mesmo evento
    try {
        $l = criar_licenca($a['email'], 'stripe', $a);
    } catch (PDOException $e) {
        if (str_contains($e->getMessage(), 'UNIQUE')) return ['duplicado' => true];
        throw $e;
    }
    if (enviar_chave($a['email'], $l['chave'])) {
        db()->prepare('UPDATE licencas SET email_enviado = 1 WHERE id = ?')->execute([$l['id']]);
    } else {
        error_log('coffee-licenca: e-mail da chave não enviado para a licença ' . $l['id']);
    }
    return ['criada' => true];
}

// ---------- download ----------
function versao_atual(): ?string
{
    $arq = cfg('pacotes') . '/atual.txt';
    $v = is_file($arq) ? trim((string) file_get_contents($arq)) : '';
    return preg_match('/^[0-9A-Za-z.\-]{1,32}$/', $v) ? $v : null;
}

function link_download(string $versao, ?int $agora = null): string
{
    $exp = ($agora ?? time()) + 600;
    $sig = hash_hmac('sha256', "$versao|$exp", (string) cfg('segredo_link'));
    return rtrim((string) cfg('base_url'), '/') . '/baixar.php?' . http_build_query(['v' => $versao, 'e' => $exp, 's' => $sig]);
}

function link_valido($v, $e, $s, ?int $agora = null): bool
{
    if (!is_string($v) || !is_string($e) || !is_string($s)) return false;
    if (!preg_match('/^[0-9A-Za-z.\-]{1,32}$/', $v) || !ctype_digit($e) || (int) $e < ($agora ?? time())) return false;
    return hash_equals(hash_hmac('sha256', "$v|$e", (string) cfg('segredo_link')), $s);
}

// ---------- e-mail ----------
function enviar_chave(string $para, string $chave): bool
{
    $base = rtrim((string) cfg('base_url'), '/');
    $html = '<p>Obrigado por comprar o <b>Coffee OS</b>!</p>'
        . '<p>Sua chave de licença:</p>'
        . '<p style="font-size:18px;font-family:monospace;color:#0A0A0A"><b>' . htmlspecialchars($chave) . '</b></p>'
        . '<p><b>Para instalar</b>, abra o terminal e cole um comando:</p>'
        . '<p>Windows (PowerShell):<br><code>irm ' . $base . '/instalar.ps1 | iex</code></p>'
        . '<p>Mac ou Linux (Terminal):<br><code>curl -fsSL ' . $base . '/instalar.sh | sh</code></p>'
        . '<p>O instalador vai pedir a chave acima. Ela vale para até 2 computadores. A licença é anual e renova sozinha; se a assinatura for cancelada, ela para de valer no fim do período pago. Guarde este e-mail.</p>';
    return enviar_email($para, 'Sua chave do Coffee OS', $html);
}

function enviar_email(string $para, string $assunto, string $html): bool
{
    if (!filter_var($para, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $para)) return false;
    $c = cfg('email') ?? [];
    $de = (string) ($c['remetente'] ?? '');
    $nome = (string) ($c['nome'] ?? 'Coffee OS');
    $cab = "From: =?UTF-8?B?" . base64_encode($nome) . "?= <$de>\r\nTo: <$para>\r\n"
        . "Subject: =?UTF-8?B?" . base64_encode($assunto) . "?=\r\nDate: " . date(DATE_RFC2822) . "\r\n"
        . "Message-ID: <" . bin2hex(random_bytes(12)) . '@' . (explode('@', $de)[1] ?? 'localhost') . ">\r\n"
        . "MIME-Version: 1.0\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n";
    $msg = $cab . "\r\n" . chunk_split(base64_encode($html));
    switch ($c['modo'] ?? 'desligado') {
        case 'arquivo': // testes locais
            return file_put_contents((string) $c['arquivo'], $msg . "\r\n----\r\n", FILE_APPEND) !== false;
        case 'smtp':
            return smtp_enviar($c, $de, $para, $msg);
    }
    return false;
}

function smtp_enviar(array $c, string $de, string $para, string $msg): bool
{
    $s = @stream_socket_client('ssl://' . $c['host'] . ':' . (int) ($c['porta'] ?? 465), $en, $es, 20);
    if (!$s) return false;
    stream_set_timeout($s, 20);
    $passo = function (?string $linha, string $codigo) use ($s): bool {
        if ($linha !== null) fwrite($s, $linha . "\r\n");
        $r = '';
        while (($l = fgets($s, 1024)) !== false) {
            $r .= $l;
            if (strlen($l) < 4 || $l[3] === ' ') break;
        }
        return strncmp($r, $codigo, 3) === 0;
    };
    $dominio = explode('@', $de)[1] ?? 'localhost';
    $ok = $passo(null, '220') && $passo("EHLO $dominio", '250') && $passo('AUTH LOGIN', '334')
        && $passo(base64_encode((string) $c['usuario']), '334') && $passo(base64_encode((string) $c['senha']), '235')
        && $passo("MAIL FROM:<$de>", '250') && $passo("RCPT TO:<$para>", '250') && $passo('DATA', '354')
        && $passo(rtrim($msg, "\r\n") . "\r\n.", '250');
    $passo('QUIT', '221');
    fclose($s);
    return $ok;
}
