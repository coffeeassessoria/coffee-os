<?php
// POST {"chave": "...", "maquina": "..."} -> {"versao": "...", "url": "link de 10 minutos"}
require __DIR__ . '/lib/nucleo.php';

const MENSAGENS = [
    'CHAVE_INVALIDA' => [403, 'Chave não encontrada. Confira se copiou a chave inteira do e-mail de compra.'],
    'CHAVE_REVOGADA' => [403, 'Esta chave foi desativada (reembolso ou cancelamento). Fale com a Coffee se achar que é um engano.'],
    'LIMITE_MAQUINAS' => [409, 'Esta chave já foi usada no número máximo de computadores. Fale com a Coffee para liberar outro.'],
];

if ($_SERVER['REQUEST_METHOD'] !== 'POST') responder(405, ['erro' => 'METODO', 'mensagem' => 'Use POST.']);
$corpo = json_decode((string) file_get_contents('php://input', false, null, 0, 4096), true);
$chave = normalizar_chave($corpo['chave'] ?? null);
$maquina = $corpo['maquina'] ?? null;
if (!$chave) responder(403, ['erro' => 'CHAVE_INVALIDA', 'mensagem' => MENSAGENS['CHAVE_INVALIDA'][1]]);
if (!is_string($maquina) || !preg_match('/^[A-Za-z0-9-]{8,64}$/', $maquina)) {
    responder(400, ['erro' => 'PEDIDO_INVALIDO', 'mensagem' => 'Pedido inválido.']);
}
try {
    $r = ativar_licenca($chave, $maquina);
    if ($r !== 'OK') responder(MENSAGENS[$r][0], ['erro' => $r, 'mensagem' => MENSAGENS[$r][1]]);
    $v = versao_atual();
    if (!$v) responder(503, ['erro' => 'SEM_VERSAO', 'mensagem' => 'Nenhuma versão publicada ainda. Tente mais tarde.']);
    responder(200, ['versao' => $v, 'url' => link_download($v)]);
} catch (Throwable $e) {
    error_log('coffee-licenca ativar: ' . $e->getMessage());
    responder(500, ['erro' => 'INTERNO', 'mensagem' => 'Erro no servidor. Tente de novo em alguns minutos.']);
}
