---
name: comercial-ativar
description: >
  Liga ou desliga o módulo comercial do Coffee OS (skills de atendimento, SDR, follow-up e resgate
  de leads). Use quando o usuário disser "ativar comercial", "temos setor de vendas agora",
  "desativar comercial", ou rodar /coffee:comercial-ativar.
---

# /coffee:comercial-ativar: ligar ou desligar o módulo comercial

1. Leia `_coffee/modulos.md`. Se não existir, crie a partir de `${CLAUDE_PLUGIN_ROOT}/templates/workspace/_coffee/modulos.md`.
2. Se o usuário pediu para desligar, troque a linha para `comercial: stand-by`, confirme em uma frase e pare.
3. Para ligar, troque para `comercial: ativo`.
4. Se `_coffee/comercial.md` estiver vazio, faça, uma por vez: qual a oferta principal e a faixa de preço; como o lead chega; quais objeções mais aparecem; o que é feito hoje quando o cliente some depois da proposta. Grave as respostas em `_coffee/comercial.md`.
5. Feche: "Módulo comercial ativo. A partir da próxima conversa eu já uso as skills de vendas. Quer começar montando o script de atendimento do WhatsApp?"
