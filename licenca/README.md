# Licenças do Coffee OS

Venda pelo Stripe, chave por e-mail, instalação com um comando e bloqueio em reembolso ou cancelamento.
Esta pasta fica fora do pacote entregue ao cliente.

## Como funciona
1. O cliente paga no Stripe (Checkout ou Payment Link).
2. `stripe-webhook` recebe o evento, cria a licença (só o hash da chave fica no banco) e envia a chave por e-mail (Resend).
3. O cliente roda o instalador. Ele chama `licenca` com a chave e um identificador aleatório do computador.
4. `licenca` confere a chave, registra o computador (até 2 por chave) e devolve um link que expira em 10 minutos para o pacote em `releases` (privado).
5. Reembolso total, contestação ou assinatura cancelada revogam a chave: o instalador e as atualizações param de funcionar para ela.

Limite honesto: quem já instalou continua com os arquivos no computador.

## Montar uma vez
1. **Supabase**: aplique `supabase/migrations/` e publique as funções `licenca` e `stripe-webhook` com verificação de JWT desligada (`supabase/config.toml`).
2. **Segredos das funções** (painel do Supabase > Edge Functions > Secrets):
   - `STRIPE_WEBHOOK_SECRET`: o `whsec_...` do webhook criado no passo 3.
   - `RESEND_API_KEY` e `EMAIL_REMETENTE` (ex.: `Coffee OS <licenca@seudominio.com.br>`, domínio verificado no Resend).
3. **Stripe** > Desenvolvedores > Webhooks: endereço `https://<projeto>.supabase.co/functions/v1/stripe-webhook`, eventos
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `charge.refunded`,
   `charge.dispute.created`, `customer.subscription.deleted`.
4. **Publicar a versão** (na raiz do repositório, no seu computador):
   ```
   $env:SUPABASE_URL="https://<projeto>.supabase.co"; $env:SUPABASE_SERVICE_ROLE_KEY="<service role>"   # PowerShell
   node licenca/scripts/publicar.mjs
   ```
   Envia o último commit como `coffee-os-<versão>.zip` e os instaladores. Suba a versão em `.claude-plugin/plugin.json` a cada atualização.

## Comandos do dia a dia
```
node licenca/scripts/licencas.mjs criar cliente@email.com      # chave manual (cortesia, teste)
node licenca/scripts/licencas.mjs reemitir cliente@email.com   # e-mail não chegou ou chave vazou
node licenca/scripts/licencas.mjs revogar cliente@email.com
node licenca/scripts/licencas.mjs liberar-maquinas cliente@email.com
node licenca/scripts/licencas.mjs listar
```

## Testes
`node --test licenca/test/*.test.mjs`
