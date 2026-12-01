---
name: carrossel
description: >
  Cria um carrossel de 5 lâminas com Hook, Body e CTA, o texto de cada lâmina e a legenda. Use
  quando o usuário disser "carrossel", "post que ensina", "dicas", "5 motivos" ou rodar /carrossel
  ou /coffee:carrossel.
argument-hint: tipo de conteúdo
---

# /carrossel + tipo de conteúdo

Exemplo pronto: `/carrossel 5 motivos para tomar café da manhã aqui`

Siga `${CLAUDE_PLUGIN_ROOT}/guia/entrega.md`.

## Entrega
| Lâmina | Papel | Texto |
|---|---|---|
| 1 | Hook | Frase que para o dedo (até 8 palavras) |
| 2 a 4 | Body | Um ponto por lâmina: título curto + 1 ou 2 linhas |
| 5 | CTA | Um pedido claro (ex.: "Chama no zap e reserva o seu") |

Depois: **legenda** (até 5 linhas, com CTA no fim).

Arte: um `laminas.html` com as 5 lâminas 1080x1350 lado a lado (uma `section` por lâmina), na marca.
Para virar imagem, rode o `arte-png.mjs` uma vez por lâmina com `--lamina N`.
