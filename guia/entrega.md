# Como os comandos do Guia entregam

Vale para /planejamento, /carrossel, /post, /campanha-ads, /reels, /legenda e /zap.

## Antes de gerar
1. Se o comando veio sem argumento, monte com o perfil (`coffee-db.mjs perfil`) e mostre montado.
2. Pergunte "Posso gerar?" (ou a pergunta do comando em `guia/comandos.json`). Gere só depois do sim.
   Se a pessoa digitou o comando completo com a barra, isso já vale como sim.

## Ao gerar
- Escreva para o cliente final do negócio, na voz de `_coffee/voz.md`. Frases curtas.
- Preço, data, número e prova só se a pessoa ou a memória deram. Senão, `R$ __` e um aviso curto.
- Pasta da entrega: `entregas/AAAA-MM-DD-<comando>-<tema-curto>/`.
- Texto (legenda, roteiro, mensagem) vai em `textos.md` nessa pasta e também na resposta.

## Arte
- Siga `padrao/ARTE.md` (contraste, destaque, bordas, nada inventado) e, no fim, feche com `/coffee:entregar`.
- Arquivo `arte.html` no tamanho 1080x1350 (feed) com as cores, fontes e logo de `identidade/marca.md`.
  Se a marca estiver vazia, use fundo claro, texto preto e uma cor de destaque, e diga que dá para
  trocar depois.
- Em fundo branco ou claro, texto sempre preto. Título grande, no máximo 8 palavras na arte.
- Para virar imagem, rode (usa o Edge ou o Chrome que já estão no computador, sem instalar nada):
  ```bash
  node "${CLAUDE_PLUGIN_ROOT}/scripts/arte-png.mjs" "entregas/<pasta>/arte.html"
  ```
  Se não achar navegador, diga para abrir o `arte.html` e tirar print. Não trave por isso.
- Nunca use geração paga de imagem sem o sim explícito da pessoa para aquela geração.

## Depois de gerar
1. Registre no histórico (é ele que monta o resumo de sexta):
   ```bash
   node --no-warnings "${CLAUDE_PLUGIN_ROOT}/scripts/coffee-db.mjs" historico-add <comando> "<pedido>" "entregas/<pasta>"
   ```
2. Se a oferta tem validade, guarde para o /abrir avisar quando estiver vencendo:
   ```bash
   node --no-warnings "${CLAUDE_PLUGIN_ROOT}/scripts/coffee-db.mjs" oferta-add "<oferta>" AAAA-MM-DD
   ```
3. Feche com um próximo passo em uma linha (ex.: "Quer a mensagem do zap para essa oferta?").
