# Licenças do Coffee OS

Venda pelo Stripe, chave por e-mail, instalação com um comando e bloqueio em reembolso ou cancelamento.
Roda na Hostinger com PHP e SQLite. Esta pasta fica fora do pacote entregue ao cliente.

## Como funciona
1. O cliente paga no Stripe (Checkout ou Payment Link).
2. `stripe.php` recebe o aviso, cria a licença (o banco guarda só o código embaralhado da chave) e envia a chave
   por licenca@coffeeassessoria.com.br.
3. O cliente roda o instalador. Ele chama `ativar.php` com a chave e um identificador aleatório do computador.
4. `ativar.php` confere a chave, registra o computador (até 2 por chave) e devolve um link de 10 minutos para `baixar.php`.
5. Reembolso total, contestação ou assinatura cancelada revogam a chave: instalar e atualizar param de funcionar.

Limite honesto: quem já instalou continua com os arquivos no computador.

## Montar e subir (cada versão)
1. Suba a versão em `.claude-plugin/plugin.json` e faça o commit.
2. `node licenca/scripts/montar.mjs` (gera `licenca/dist/`, não envia nada).
3. No Gerenciador de Arquivos da Hostinger:
   - `dist/publico/*` vai para `public_html/licenca/`
   - `dist/privado/*` vai para `domains/coffeeassessoria.com.br/coffee-licenca/` (fora do public_html)

## Configurar uma vez
1. Crie a caixa licenca@coffeeassessoria.com.br no painel da Hostinger.
2. Em `coffee-licenca/`, copie `config.exemplo.php` para `config.php` e preencha: senha da caixa,
   `segredo_link` (64 caracteres aleatórios) e `stripe_webhook_secret`.
3. Stripe > Desenvolvedores > Webhooks: endereço `https://coffeeassessoria.com.br/licenca/stripe.php`, eventos
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `charge.refunded`,
   `charge.dispute.created`, `customer.subscription.deleted`. O `whsec_...` gerado vai no `config.php`.
4. Stripe > Catálogo de produtos > Adicionar produto: nome `Coffee OS`, preço **recorrente**, R$ 497,00, cobrança **anual**.
   Depois, no produto, crie um **Link de pagamento** e ative "Coletar endereço de e-mail" (vem por padrão).
   Esse link vai no botão de compra da página de vendas.

## Assinatura anual (R$ 497,00 por ano)
- A licença vale enquanto a assinatura estiver ativa. O Stripe cobra sozinho todo ano, sem o cliente refazer nada.
- Cliente cancelou: a chave continua até o fim do ano pago. Quando o Stripe encerra a assinatura
  (`customer.subscription.deleted`), a chave é bloqueada.
- Renovação não paga: o Stripe tenta de novo e, se não conseguir, encerra a assinatura e a chave é bloqueada.
  Ajuste em Stripe > Configurações > Faturamento > Assinaturas e e-mails > "Cancelar a assinatura" após as tentativas.
- Reembolso total ou contestação bloqueiam na hora (pela cobrança ou, na assinatura, pelo cliente do Stripe).

## Comandos do dia a dia (SSH da Hostinger, dentro de public_html/licenca/lib)
```
php admin.php criar cliente@email.com        # cortesia ou teste; envia a chave por e-mail
php admin.php reemitir cliente@email.com     # e-mail não chegou ou chave vazou
php admin.php revogar cliente@email.com
php admin.php liberar-maquinas cliente@email.com
php admin.php listar
```

## Testes
`php licenca/test/nucleo_test.php`
