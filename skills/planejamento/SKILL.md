---
name: planejamento
description: >
  Monta o calendário de conteúdo do mês: 12 ideias, 12 artes sugeridas e a ordem de postagem, e
  coloca tudo na agenda do /abrir. Use quando o usuário disser "planejar o mês", "calendário de
  posts", "calendário do mês", "planejar a campanha", "o que postar esse mês" ou rodar /planejamento ou /coffee:planejamento.
argument-hint: ideia + finalidade
---

# /planejamento + ideia + finalidade

Exemplo pronto: `/planejamento cafeteria + atrair cliente no fim de semana + aumentar ticket`

Siga `${CLAUDE_PLUGIN_ROOT}/guia/entrega.md`. Sem argumento, use o perfil (o que vende + para quem + meta).

## Entrega
1. **Calendário do mês** em tabela: nº, data, dia da semana, formato (post, carrossel, reels,
   campanha-ads, zap), ideia em uma linha e o comando pronto (ex.: `/post combo do sábado`).
   12 ideias, 3 por semana, seguindo a rotina: terça post, quarta carrossel, quinta anúncio ou reels,
   sábado zap. Comece pela próxima data livre a partir de hoje.
2. **12 artes sugeridas**: para cada ideia, o título da arte (até 8 palavras) e o que aparece nela.
3. **Ordem de postagem**: por que esta ordem (atrair, ensinar, oferecer) em até 3 linhas.

Salve em `entregas/AAAA-MM-DD-planejamento/calendario.md` e grave a agenda:
- Escreva `agenda.json` na mesma pasta: `[{"data":"AAAA-MM-DD","tipo":"post","titulo":"...","comando":"/post ..."}]`
- Rode `node --no-warnings "${CLAUDE_PLUGIN_ROOT}/scripts/coffee-db.mjs" agenda-importar "entregas/<pasta>/agenda.json"`

Feche: "Pronto. Todo dia o /abrir te lembra do post do dia. Quer que eu já gere o primeiro?"
