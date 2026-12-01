<?php
// Testes do núcleo: php licenca/test/nucleo_test.php
declare(strict_types=1);
$tmp = sys_get_temp_dir() . '/coffee-licenca-teste-' . bin2hex(random_bytes(4));
mkdir("$tmp/pacotes", 0700, true);
file_put_contents("$tmp/config.php", '<?php return ' . var_export([
    'base_url' => 'http://teste/licenca', 'banco' => "$tmp/l.sqlite", 'pacotes' => "$tmp/pacotes",
    'segredo_link' => 'segredo', 'stripe_webhook_secret' => 'whsec_teste', 'max_maquinas' => 2,
    'email' => ['modo' => 'arquivo', 'arquivo' => "$tmp/emails.txt", 'remetente' => 'licenca@coffeeassessoria.com.br'],
], true) . ';');
putenv("COFFEE_LICENCA_CONFIG=$tmp/config.php");
require __DIR__ . '/../hostinger/lib/nucleo.php';

$falhas = 0;
function ok(bool $c, string $nome): void { global $falhas; echo ($c ? 'ok   ' : 'FALHA ') . $nome . PHP_EOL; if (!$c) $falhas++; }

// chaves
$vistas = [];
for ($i = 0; $i < 500; $i++) { $c = gerar_chave(); $vistas[$c] = 1; if (normalizar_chave($c) !== $c) ok(false, "formato $c"); }
ok(count($vistas) === 500, 'gera 500 chaves únicas no formato');
$c = gerar_chave();
ok(normalizar_chave('  ' . strtolower($c) . "\n") === $c, 'normaliza espaços e minúsculas');
ok(normalizar_chave('COFFEE-1234') === null && normalizar_chave('COFFEE-IIII-0000-0000-0000-0000') === null && normalizar_chave(42) === null, 'rejeita formato errado');
ok(hash_chave('abc') === 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad', 'hash SHA-256');

// assinatura Stripe
$corpo = '{"id":"evt_1"}'; $t = 1800000000; $sig = hash_hmac('sha256', "$t.$corpo", 'whsec_teste');
ok(verificar_assinatura_stripe($corpo, "t=$t,v1=$sig", 'whsec_teste', $t + 10), 'aceita assinatura válida');
ok(verificar_assinatura_stripe($corpo, "t=$t,v1=00,v1=$sig", 'whsec_teste', $t), 'aceita com várias v1');
ok(!verificar_assinatura_stripe($corpo . ' ', "t=$t,v1=$sig", 'whsec_teste', $t), 'recusa corpo alterado');
ok(!verificar_assinatura_stripe($corpo, "t=$t,v1=$sig", 'outro', $t), 'recusa segredo errado');
ok(!verificar_assinatura_stripe($corpo, "t=$t,v1=$sig", 'whsec_teste', $t + 301), 'recusa assinatura vencida');
ok(!verificar_assinatura_stripe($corpo, null, 'whsec_teste', $t) && !verificar_assinatura_stripe($corpo, "t=$t,v1=$sig", '', $t), 'recusa sem cabeçalho ou segredo');

// eventos
$ev = fn($type, $o) => ['type' => $type, 'data' => ['object' => $o]];
$a = decidir_evento($ev('checkout.session.completed', ['id' => 'cs_1', 'payment_status' => 'paid', 'customer_details' => ['email' => 'Eberlin@Ex.com'], 'payment_intent' => 'pi_1']));
ok($a === ['tipo' => 'criar', 'email' => 'eberlin@ex.com', 'sessao' => 'cs_1', 'pagamento' => 'pi_1', 'assinatura' => null, 'cliente' => null], 'compra paga vira criar');
ok(decidir_evento($ev('checkout.session.completed', ['id' => 'cs_2', 'payment_status' => 'unpaid', 'customer_details' => ['email' => 'a@b.co']])) === null, 'boleto pendente não cria');
ok(decidir_evento($ev('charge.refunded', ['refunded' => false, 'payment_intent' => 'pi_1'])) === null, 'reembolso parcial não revoga');
ok(decidir_evento($ev('charge.refunded', ['refunded' => true, 'payment_intent' => 'pi_1']))['motivo'] === 'reembolso', 'reembolso total revoga');
ok(decidir_evento($ev('customer.subscription.deleted', ['id' => 'sub_1']))['campo'] === 'stripe_assinatura', 'cancelamento revoga');
ok(decidir_evento($ev('invoice.paid', [])) === null, 'ignora outros eventos');

// fluxo completo no banco
ok(aplicar_acao($a) === ['criada' => true], 'cria licença');
ok(aplicar_acao($a) === ['duplicado' => true], 'evento repetido não duplica');
preg_match('/COFFEE(-[0-9A-Z]{4}){5}/', base64_decode(preg_replace('/^.*?\r\n\r\n/s', '', explode("\r\n----", file_get_contents("$tmp/emails.txt"))[0])), $m);
$chave = $m[0] ?? '';
ok($chave !== '' && db()->query('SELECT email_enviado FROM licencas')->fetchColumn() == 1, 'e-mail sai com a chave');
ok(db()->query('SELECT COUNT(*) FROM licencas WHERE chave_hash LIKE "COFFEE%"')->fetchColumn() == 0, 'banco guarda só o hash');
ok(ativar_licenca($chave, 'maquina-0001') === 'OK' && ativar_licenca($chave, 'maquina-0002') === 'OK', 'ativa 2 computadores');
ok(ativar_licenca($chave, 'maquina-0001') === 'OK', 'mesmo computador reinstala');
ok(ativar_licenca($chave, 'maquina-0003') === 'LIMITE_MAQUINAS', 'terceiro computador bloqueado');
ok(ativar_licenca(gerar_chave(), 'maquina-0001') === 'CHAVE_INVALIDA', 'chave inexistente');
ok(aplicar_acao(decidir_evento($ev('charge.refunded', ['refunded' => true, 'payment_intent' => 'pi_1']))) === ['revogadas' => 1], 'reembolso revoga');
ok(ativar_licenca($chave, 'maquina-0001') === 'CHAVE_REVOGADA', 'chave revogada não ativa');

// assinatura anual: sessão sem pagamento direto; reembolso acha a licença pelo cliente
$anual = decidir_evento($ev('checkout.session.completed', ['id' => 'cs_anual', 'payment_status' => 'paid', 'customer_details' => ['email' => 'anual@ex.com'],
    'payment_intent' => null, 'subscription' => 'sub_anual', 'customer' => 'cus_anual']));
ok($anual['assinatura'] === 'sub_anual' && $anual['cliente'] === 'cus_anual' && $anual['pagamento'] === null, 'assinatura anual guarda assinatura e cliente');
aplicar_acao($anual);
$chaveAnual = gerar_chave();
db()->prepare('UPDATE licencas SET chave_hash = ? WHERE stripe_sessao = ?')->execute([hash_chave($chaveAnual), 'cs_anual']);
ok(ativar_licenca($chaveAnual, 'maquina-anual') === 'OK', 'licença anual ativa');
ok(aplicar_acao(decidir_evento($ev('charge.refunded', ['refunded' => true, 'payment_intent' => 'pi_renova', 'customer' => 'cus_anual']))) === ['revogadas' => 1], 'reembolso da anuidade revoga pelo cliente');
ok(ativar_licenca($chaveAnual, 'maquina-anual') === 'CHAVE_REVOGADA', 'anual revogada não ativa');
aplicar_acao(['tipo' => 'criar', 'email' => 'b@ex.com', 'sessao' => 'cs_b', 'pagamento' => null, 'assinatura' => 'sub_b', 'cliente' => 'cus_b']);
ok(aplicar_acao(decidir_evento($ev('customer.subscription.deleted', ['id' => 'sub_b']))) === ['revogadas' => 1], 'fim da assinatura revoga');

// banco antigo (sem a coluna do cliente) é atualizado sozinho, sem perder licenças
$dirVelho = "$tmp/velho"; mkdir($dirVelho);
$velho = new PDO("sqlite:$dirVelho/l.sqlite");
$velho->exec("CREATE TABLE licencas (id INTEGER PRIMARY KEY, chave_hash TEXT NOT NULL UNIQUE, email TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'ativa', max_maquinas INTEGER NOT NULL DEFAULT 2, origem TEXT NOT NULL DEFAULT 'manual', stripe_sessao TEXT UNIQUE, stripe_pagamento TEXT, stripe_assinatura TEXT, email_enviado INTEGER NOT NULL DEFAULT 0, motivo_revogacao TEXT, criada_em TEXT NOT NULL, revogada_em TEXT); INSERT INTO licencas (chave_hash, email, criada_em) VALUES ('h', 'v@ex.com', 'x')");
$velho = null;
file_put_contents("$dirVelho/config.php", '<?php return ' . var_export(['banco' => "$dirVelho/l.sqlite"], true) . ';');
$saida = shell_exec('COFFEE_LICENCA_CONFIG=' . escapeshellarg("$dirVelho/config.php") . ' ' . escapeshellarg(PHP_BINARY) . ' -r ' . escapeshellarg(
    'require ' . var_export(__DIR__ . '/../hostinger/lib/nucleo.php', true) . '; echo implode(",", array_column(db()->query("PRAGMA table_info(licencas)")->fetchAll(), "name")), "|", db()->query("SELECT COUNT(*) FROM licencas")->fetchColumn();'));
ok(str_contains((string) $saida, 'stripe_cliente') && str_ends_with(trim((string) $saida), '|1'), 'banco antigo ganha a coluna e mantém as licenças');

// link de download
$url = link_download('0.1.0', 1000);
parse_str(parse_url($url, PHP_URL_QUERY), $q);
ok(link_valido($q['v'], $q['e'], $q['s'], 1000), 'link assinado vale');
ok(!link_valido($q['v'], $q['e'], $q['s'], 1601), 'link expira em 10 minutos');
ok(!link_valido('0.2.0', $q['e'], $q['s'], 1000) && !link_valido('../x', $q['e'], $q['s'], 1000), 'link adulterado não vale');

exec('rm -rf ' . escapeshellarg($tmp));
echo $falhas ? "$falhas falha(s)\n" : "todos os testes passaram\n";
exit($falhas ? 1 : 0);
