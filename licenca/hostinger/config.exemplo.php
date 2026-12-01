<?php
// Copie para domains/coffeeassessoria.com.br/coffee-licenca/config.php (FORA do public_html).
// Nunca coloque este arquivo preenchido no Git nem no chat.
return [
    'base_url' => 'https://coffeeassessoria.com.br/licenca',
    'banco' => __DIR__ . '/licencas.sqlite',
    'pacotes' => __DIR__ . '/pacotes',
    'segredo_link' => 'TROQUE-por-64-caracteres-aleatorios',
    'stripe_webhook_secret' => 'whsec_...',
    'max_maquinas' => 2,
    'email' => [
        'modo' => 'smtp',
        'host' => 'smtp.hostinger.com',
        'porta' => 465,
        'usuario' => 'licenca@coffeeassessoria.com.br',
        'senha' => 'senha da caixa licenca@ (painel Hostinger > E-mails)',
        'remetente' => 'licenca@coffeeassessoria.com.br',
        'nome' => 'Coffee OS',
    ],
];
