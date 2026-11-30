---
name: follow-up
description: >
  Gera a cadência de follow-up e as mensagens de cada toque: prospecção (5 toques em 14 dias) e
  pós-proposta (D+2, D+4, D+7). Lê o pipeline e diz quem precisa de toque hoje. Use quando o usuário
  disser "follow-up", "cliente sumiu", "não respondeu a proposta", "cadência", "quem eu cobro hoje",
  ou rodar /coffee:follow-up.
---

# /coffee:follow-up: cadências que não incomodam

> Módulo comercial: se `_coffee/modulos.md` disser `comercial: stand-by`, avise em uma frase que o módulo está desligado e ofereça `/coffee:comercial-ativar`. Se o usuário quiser seguir mesmo assim, siga.

## Regras comerciais Coffee (valem sempre)
- Tudo sai como **rascunho**. Nada é enviado a um cliente sem o "pode mandar" do usuário.
- Nunca invente caso, cliente, número, prazo ou garantia. Prova só vem de `_coffee/comercial.md` (diferenciais e provas). Se não houver prova, escreva sem prova.
- Pediu para parar, parou: marque o lead como `nao-contatar` no pipeline e nunca mais sugira contato.
- Mensagem curta: no máximo 4 linhas no WhatsApp ou Direct. Uma pergunta por mensagem.
- Cada toque traz algo novo (uma ideia, um dado, uma observação). "Viu minha mensagem?" é proibido.
- Nada de automação que fira os termos das plataformas (disparo em massa, robô no navegador, número não oficial). O Coffee prepara; quem envia é a pessoa ou a ferramenta oficial.
- Use a voz de `_coffee/voz.md` e o tratamento definido lá.

Se `_coffee/comercial.md` tiver uma cadência própria, ela manda. Senão, use as cadências abaixo.

## Cadência de prospecção (5 toques em 14 dias)
| Dia | Formato | O que levar de novo |
|---|---|---|
| D1 | Texto | Algo específico que você viu do negócio dele + a dor que isso indica + pergunta se faz sentido mostrar em 2 minutos. Termine deixando a porta aberta. |
| D3 | Texto | Uma prova real de `_coffee/comercial.md` (cliente parecido, resultado). Sem prova, use uma observação útil. |
| D5 | Áudio de 30 a 60 s (roteiro) | Tom de conversa: a dor que você mais vê no nicho dele e o convite para 15 minutos. |
| D9 | Texto ou ligação | Um achado concreto do site/perfil dele com 2 pontos que custam clientes, ou um dado do setor com a fonte. |
| D14 | Texto | Encerramento: assume que não é o momento, agradece e deixa a porta aberta. Depois vai para nutrição (`/coffee:resgate-leads`). |

Respondeu em qualquer toque: para a cadência e passa para `/coffee:qualificar-lead`.

## Cadência pós-proposta (validade padrão de 7 dias)
| Dia | Mensagem |
|---|---|
| D+2 | Pergunta qual ponto vale destravar juntos: escopo, valor ou prazo. |
| D+4 | Retoma a dor que o cliente disse na reunião e mostra como a opção recomendada resolve logo no começo. Lembra a validade. |
| D+7 | Avisa que a validade terminou e que a vaga de produção será liberada; se ainda fizer sentido, ele avisa até amanhã. Porta aberta. |
Depois do D+7 em silêncio: etapa `perdido` (motivo: sumiu depois da proposta) ou `nutricao`. Nunca "E aí, decidiu?".

## Como entregar
1. Leia o pipeline e liste quem tem toque **hoje** (ou o lead que o usuário citou).
2. Para cada um, escreva a mensagem já personalizada com o que está no pipeline e na conversa. Onde faltar um detalhe específico, deixe `[DETALHE: o que você viu no perfil dele]` e avise.
3. Proponha a atualização do pipeline (toques, último contato, próxima ação e data).
