# Custos: o que é pago e o que é grátis

Regra 3 do Padrão de Qualidade: diga o preço e espere o "sim" antes de qualquer geração paga.
Tudo que é pago cai na conta do PRÓPRIO usuário (a chave ou o conector é dele), nunca da Coffee. Como conectar: `imagem/CONECTAR.md`.
Os preços mudam: confira a página de preços do provedor no dia e diga a data da consulta.

| Ação | Paga? | Onde conferir |
|---|---|---|
| Gerar ou editar imagem (OpenAI) | sim, por imagem, varia com tamanho e qualidade | platform.openai.com/pricing |
| Gerar ou editar imagem (Google Gemini) | sim, por imagem | ai.google.dev/pricing |
| Higgsfield, Kairogen (conector) | sim, créditos do plano do usuário | o próprio Claude mostra antes de gerar |
| Voz gerada (OpenAI TTS) | sim, por caractere | platform.openai.com/pricing |
| Transcrever com Whisper local | grátis (roda no computador) | |
| Transcrever pela API da OpenAI | sim, por minuto | platform.openai.com/pricing |
| ffmpeg, Playwright, ferramentas Coffee | grátis | |
| Anúncios (Meta, Google) | sim, a verba do usuário | gerenciador de anúncios |

Ferramentas pagas da Coffee recusam rodar sem `--custo-ok` e mostram a estimativa antes.
