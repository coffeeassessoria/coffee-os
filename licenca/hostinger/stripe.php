<?php
// Webhook do Stripe: compra paga cria a licença e envia a chave; reembolso, contestação
// ou assinatura cancelada desativam a licença.
require __DIR__ . '/lib/nucleo.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') responder(405, ['erro' => 'METODO']);
$corpo = (string) file_get_contents('php://input');
try {
    if (!verificar_assinatura_stripe($corpo, $_SERVER['HTTP_STRIPE_SIGNATURE'] ?? null, (string) cfg('stripe_webhook_secret'))) {
        responder(400, ['erro' => 'ASSINATURA']);
    }
    $ev = json_decode($corpo, true);
    $acao = is_array($ev) ? decidir_evento($ev) : null;
    if (!$acao) responder(200, ['ignorado' => true]);
    responder(200, aplicar_acao($acao));
} catch (Throwable $e) {
    error_log('coffee-licenca stripe: ' . $e->getMessage());
    responder(500, ['erro' => 'INTERNO']); // o Stripe tenta de novo
}
