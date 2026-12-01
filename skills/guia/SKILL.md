---
name: guia
description: >
  Guia do Coffee OS para quem não sabe comando. Traduz pedido livre ("quero um post", "quero vender
  o combo", "quero planejar o mês", "faz um vídeo") no comando certo, mostra montado para copiar e
  pergunta "Posso gerar?". Use sempre que o usuário pedir conteúdo, post, arte, anúncio, vídeo,
  legenda, mensagem de WhatsApp ou planejamento sem usar comando.
---

# Guia: pedido livre vira comando pronto

Leia e siga `${CLAUDE_PLUGIN_ROOT}/comandos/guia.md`. A tabela de comandos é
`${CLAUDE_PLUGIN_ROOT}/guia/comandos.json`.

Se o perfil do negócio ainda não existir (`coffee-db.mjs perfil` com `"completo": false`), faça antes
as 3 perguntas de `${CLAUDE_PLUGIN_ROOT}/guia/boas-vindas.md`, uma por vez.
