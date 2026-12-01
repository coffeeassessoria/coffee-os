<?php
// Gestão manual pelo SSH da Hostinger. Uso:
//   php admin.php criar <email> [maquinas]   (cortesia ou teste; envia a chave por e-mail)
//   php admin.php reemitir <email>           (chave nova; a antiga deixa de valer)
//   php admin.php revogar <email>
//   php admin.php liberar-maquinas <email>
//   php admin.php listar
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
require __DIR__ . '/nucleo.php';

[$cmd, $email, $extra] = array_pad(array_slice($argv, 1), 3, null);
$email = $email ? strtolower(trim($email)) : null;
$sair = function (string $m, int $c = 1) { fwrite($c ? STDERR : STDOUT, $m . PHP_EOL); exit($c); };

if ($cmd === 'listar') {
    foreach (db()->query('SELECT email, status, origem, email_enviado, criada_em FROM licencas ORDER BY criada_em DESC') as $l) {
        echo implode("\t", $l), PHP_EOL;
    }
    exit(0);
}
if (!$email || !filter_var($email, FILTER_VALIDATE_EMAIL)) $sair('Informe o e-mail do cliente.');

switch ($cmd) {
    case 'criar':
        $max = $extra === null ? null : (int) $extra;
        if ($max !== null && $max < 1) $sair('Número de máquinas inválido.');
        $l = criar_licenca($email, 'manual', [], $max);
        $env = enviar_chave($email, $l['chave']);
        if ($env) db()->prepare('UPDATE licencas SET email_enviado = 1 WHERE id = ?')->execute([$l['id']]);
        $sair("Licença criada para $email: {$l['chave']}" . ($env ? ' (e-mail enviado)' : ' (e-mail NÃO enviado)'), 0);
    case 'reemitir':
        $st = db()->prepare("SELECT id FROM licencas WHERE email = ? AND status = 'ativa' ORDER BY criada_em DESC LIMIT 1");
        $st->execute([$email]);
        $id = $st->fetchColumn();
        if (!$id) $sair('Nenhuma licença ativa para esse e-mail.');
        $chave = gerar_chave();
        $env = enviar_chave($email, $chave);
        db()->prepare('UPDATE licencas SET chave_hash = ?, email_enviado = ? WHERE id = ?')->execute([hash_chave($chave), $env ? 1 : 0, $id]);
        $sair("Chave nova para $email: $chave" . ($env ? ' (e-mail enviado)' : ' (e-mail NÃO enviado)'), 0);
    case 'revogar':
        $sair(revogar('email', $email, 'manual') . ' licença(s) revogada(s).', 0);
    case 'liberar-maquinas':
        $st = db()->prepare('DELETE FROM ativacoes WHERE licenca_id IN (SELECT id FROM licencas WHERE email = ?)');
        $st->execute([$email]);
        $sair($st->rowCount() . ' computador(es) liberado(s).', 0);
}
$sair('Comando desconhecido. Veja o topo deste arquivo.');
