<?php
// Coffee OS: recebe o formulário de orçamento, grava em SQLite e avisa por e-mail. Propriedade da Coffee Assessoria.
// Configuração FORA da pasta pública: ../coffee-config.php com  <?php return ['email_aviso' => '[[seu@email]]', 'banco' => __DIR__.'/coffee-leads.sqlite'];
// Compatível com PHP 7.3 a 8.x.
declare(strict_types=1);
$cfg = require dirname(__DIR__) . '/coffee-config.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit; }
if (!empty($_POST['site'])) { header('Location: obrigado.html'); exit; } // armadilha para robô
$campo = function (string $n, int $max): string { return mb_substr(trim(strip_tags((string)($_POST[$n] ?? ''))), 0, $max); };
$nome = $campo('nome', 120); $whats = $campo('whatsapp', 30); $email = $campo('email', 160); $msg = $campo('mensagem', 2000);
if ($nome === '' || ($whats === '' && !filter_var($email, FILTER_VALIDATE_EMAIL))) { http_response_code(422); exit('Preencha nome e WhatsApp ou e-mail.'); }
// WhatsApp: guarda no formato internacional (+55 se vier sem país)
$dig = preg_replace('/\D+/', '', $whats);
if ($dig !== '' && strpos($whats, '+') !== 0 && strlen($dig) <= 11) { $dig = '55' . $dig; }
$whats = $dig !== '' ? '+' . $dig : '';
$db = new PDO('sqlite:' . $cfg['banco']); $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$db->exec('CREATE TABLE IF NOT EXISTS leads (id INTEGER PRIMARY KEY, criado_utc TEXT, nome TEXT, whatsapp TEXT, email TEXT, mensagem TEXT, origem TEXT)');
$st = $db->prepare('INSERT INTO leads (criado_utc, nome, whatsapp, email, mensagem, origem) VALUES (?,?,?,?,?,?)');
$st->execute([gmdate('c'), $nome, $whats, $email, $msg, mb_substr((string)($_POST['utm'] ?? ''), 0, 300)]);
@mail($cfg['email_aviso'], 'Novo pedido de orçamento', "Nome: $nome\nWhatsApp: $whats\nE-mail: $email\n\n$msg", 'Content-Type: text/plain; charset=utf-8');
header('Location: obrigado.html');
