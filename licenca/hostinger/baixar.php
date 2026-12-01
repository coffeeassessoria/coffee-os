<?php
// Entrega o pacote do Coffee OS só com link assinado e dentro do prazo.
require __DIR__ . '/lib/nucleo.php';

$v = $_GET['v'] ?? null;
if (!link_valido($v, $_GET['e'] ?? null, $_GET['s'] ?? null)) {
    http_response_code(403);
    exit('Link expirado. Rode o instalador de novo.');
}
$arq = cfg('pacotes') . "/coffee-os-$v.zip";
if (!is_file($arq)) {
    http_response_code(404);
    exit('Versão não encontrada.');
}
header('Content-Type: application/zip');
header('Content-Length: ' . filesize($arq));
header("Content-Disposition: attachment; filename=\"coffee-os-$v.zip\"");
header('Cache-Control: no-store');
readfile($arq);
