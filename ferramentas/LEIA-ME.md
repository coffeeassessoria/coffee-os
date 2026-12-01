# Ferramentas Coffee

Ferramentas originais do Coffee OS, propriedade da Coffee Assessoria. Rodam no Windows, no Mac e no Linux
(Python 3.9+ e Node 18+). As skills chamam cada uma pelo caminho `${CLAUDE_PLUGIN_ROOT}/ferramentas/...`.

| Pasta | O que tem |
|---|---|
| `comum.py`, `confere_chave.py`, `custos.md` | achar o ffmpeg, um trabalho pesado por vez, chave sem nunca imprimir, o que é pago |
| `video/` | transcrever, recomeços, sincronizar, cortar, quadros, reduzir, medir a fala |
| `motion/` | pico do efeito no quadro, trechos parados, folha de conferência, prévia 720, entrega final |
| `imagem/` | gerar e editar com a chave do próprio usuário (OpenAI ou Gemini), guia para conectar (`CONECTAR.md`), cor da marca, recorte de fundo verde, acerto de tom |
| `arte/` | contraste medido no PNG, paleta do cliente |
| `site/` | medir a landing page, conferir o site antes e depois, manifesto de publicação, prévia única, modelo de página |
| `ads/` | relatório de anúncios a partir do CSV do Meta ou do Google |

Dependências, instaladas só com o "ok" do usuário: `ffmpeg`; `pip install numpy pillow faster-whisper`;
`npm i -g playwright` (para `site/`).

Regras que todas seguem: nada pago sem `--custo-ok`; chave nunca impressa; nada é apagado; trabalho pesado espera a vez.
