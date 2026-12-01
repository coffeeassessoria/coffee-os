---
name: post
description: >
  Cria o post do dia: arte, legenda e mensagem de WhatsApp a partir de uma ideia ou oferta. Use quando
  o usuário disser "quero um post", "post para hoje", "posta essa promoção" ou rodar /post ou
  /coffee:post.
argument-hint: conteúdo do post
---

# /post + conteúdo

Exemplo pronto: `/post promoção combo café + croissant R$19,90`

Siga `${CLAUDE_PLUGIN_ROOT}/guia/entrega.md`.

## Entrega (nesta ordem)
1. **Arte** (`arte.html` + PNG): título curto, oferta e preço em destaque, chamada para ação.
2. **Legenda**: até 5 linhas. Primeira linha prende, última pede a ação. Até 5 hashtags locais.
3. **Mensagem de WhatsApp**: até 4 linhas, com a oferta e uma pergunta que puxa resposta
   (ex.: "Separo um para você?").

Se o post saiu da agenda do /abrir, marque como feito: `coffee-db.mjs agenda-feito <id>`.
