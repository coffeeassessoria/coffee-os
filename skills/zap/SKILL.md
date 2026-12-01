---
name: zap
description: >
  Escreve a mensagem de WhatsApp de uma oferta, pronta para copiar e colar, com chamada para comprar.
  Use quando o usuário disser "zap", "WhatsApp", "mensagem para os clientes", "vender o combo",
  "lista de transmissão" ou rodar /zap ou /coffee:zap. Nunca envia sozinho.
argument-hint: oferta
---

# /zap + oferta

Exemplo pronto: `/zap combo da semana`

Siga `${CLAUDE_PLUGIN_ROOT}/guia/entrega.md`.

## Entrega
Mensagem num bloco de código (para copiar), no máximo 5 linhas:
1. Abertura no tom da casa.
2. A oferta: o que é, preço e até quando.
3. CTA com uma pergunta fácil de responder (ex.: "Quer que eu separe o seu?").

Use no máximo 2 emojis. Sem preço ou prazo informado, `R$ __` e `até __` e um aviso curto.
Se o Guia ofereceu o pacote completo ("arte + legenda + zap"), entregue também a arte e a legenda
como no /post.

Se a oferta tem prazo, grave com `oferta-add`. Nada é enviado: quem manda é a pessoa.
