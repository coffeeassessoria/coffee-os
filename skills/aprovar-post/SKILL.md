---
name: aprovar-post
description: >
  Mostra a fila de conteúdos prontos (posts, carrosséis, reels) e conduz a aprovação: revisar, pedir ajuste,
  aprovar e marcar como publicado. Use quando o usuário disser "aprovar post", "o que falta postar",
  "fila de posts", "revisar conteúdo da semana" ou rodar /coffee:aprovar-post.
---

# /coffee:aprovar-post: fila de aprovação

Siga o Padrão Coffee. Nada é publicado em rede social por aqui: o Coffee OS prepara, o dono aprova e posta (ou agenda na ferramenta dele).

## 1. Montar a fila
- Fonte principal: a tabela `agenda` de `_coffee/coffee.db` (criada por /coffee:planejamento e /coffee:post), itens com `feito` vazio ou 0. Use `node "${CLAUDE_PLUGIN_ROOT}/scripts/coffee-db.mjs"` se existir; senão leia com `sqlite3`.
- Fonte reserva: pastas em `entregas/` com `arte.html`, PNGs ou `legenda.md` sem arquivo `APROVADO`.
- Se não houver nada: diga "Fila vazia. Quer criar o conteúdo da semana com /coffee:planejamento?" e pare.

## 2. Mostrar
Uma linha por item, em ordem de data: `[data] [formato] [tema] (status)`. No máximo 10; avise se houver mais.

## 3. Revisar um item por vez
Para cada item que o usuário escolher, confira e aponte só o que estiver errado:
- Bate com `identidade/marca.md` (cores, fontes, logo) e com `_coffee/voz.md`.
- Ortografia, preço, data e oferta conferem com `_coffee/negocio.md` (nunca invente preço ou prova).
- Tem chamada para ação clara e no máximo 1 ideia por peça.
- Legenda dentro do limite da rede (Instagram: 2.200 caracteres; até 5 hashtags relevantes).
Depois pergunte: **Aprovar**, **Ajustar** (diga o quê) ou **Descartar**.

## 4. Registrar
- Aprovar: crie `APROVADO` na pasta da entrega com data e, na agenda, marque o status `aprovado`. Entregue o caminho dos PNGs e a legenda pronta para copiar.
- Publicado: quando o usuário disser que postou, marque `feito = 1`.
- Ajustar: faça o ajuste (ou chame a skill que gerou a peça) e volte ao passo 3.
Nunca apague entregas descartadas: mova para `entregas/_descartados/`.
