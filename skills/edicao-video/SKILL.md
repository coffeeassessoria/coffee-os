---
name: edicao-video
description: >
  Edita vídeos gravados com ajuda da IA: monta Reels com takes reais, corta respiros e recomeços pela
  transcrição, legenda pela fala, sincroniza câmera e tela de aula gravada, tira cortes verticais de live,
  ajusta volume, troca trilha e reduz o arquivo para postar. Use quando o usuário disser "edita esse vídeo",
  "corta os erros", "legenda", "faz cortes da live", "monta um Reel com esses vídeos", "reduz para mandar no
  celular" ou rodar /coffee:edicao-video.
---

# /coffee:edicao-video

Siga o Padrão Coffee e `padrao/QUALIDADE.md`. A IA faz o trabalho braçal (transcrever, achar erros, cortar, legendar, conferir); o usuário finaliza no editor dele (CapCut, Premiere, DaVinci) ou recebe o vídeo montado. Tudo roda no computador do usuário, de graça.

## Ferramentas
ffmpeg (instale só depois de dizer o que é e ter o "ok") e Whisper local para transcrever. Material do cliente fica em `clientes/<nome>/materiais/`; saída em `clientes/<nome>/entregas/` ou `entregas/video-[nome]/`.

## 1. Reel com takes reais
- **Os takes carregam o vídeo**. Vinheta é pontuação: abertura curta (~2,5 s) e divisória entre partes, nunca o conteúdo.
- Trechos de montagem com cortes curtos (0,6 a 0,9 s). Um único estilo de legenda no vídeo inteiro.
- Legenda palavra a palavra só quando há narração. Sem voz, texto comum com sombra.
- Whoosh marca a entrada de texto, não o corte. Um filtro de cor para a peça toda. Logo final em arquivo original e com movimento.
- **Antes de pôr trilha, veja se o vídeo já tem música**: meça o volume das pausas (bem baixo, em torno de -35 a -46 dB, quer dizer sem música). Se já tiver, pergunte antes; duas músicas brigam.
- Texto sem invenção: nada de número, prazo ou promessa que o usuário não deu. Sem roteiro, escreva descritivo e avise que é provisório.
- Nada de efeito que parece travamento (rebobinar, congelar, arrastar a agulha).
- Versão para anúncio: troque o fim ("toque em Saiba mais" no lugar de "link na bio") e suba o texto para longe dos botões.
- Pessoa identificável, marca de terceiros ou pessoa conhecida na tela: não vira anúncio sem autorização.

## 2. Cortar erros (respiros e recomeços)
1. Transcreva com tempo por palavra e gere uma **folha de leitura numerada**.
2. **Leia a transcrição inteira**. Detector automático acha menos da metade dos recomeços. Sinais: frase que não fecha, a mesma ideia dita de novo, "vamos de novo", fala de bastidor ("gravando", "pode cortar"). Fica sempre a **última tentativa**.
3. Respiros acima de ~1,2 s saem. Pausa de 4 s ou mais é decisão do usuário (cortar, encurtar ou acelerar).
4. Mostre a lista de cortes antes de cortar.

## 3. Aula gravada (câmera + tela)
- Peça a gravação da tela inteira; recorte de tela sai cortado na origem e não tem conserto.
- **Sincronize primeiro, corte depois**: descubra o atraso entre câmera e tela pelo som e aplique o mesmo valor a tudo. Corte as duas faixas no mesmo instante.
- Layout: tela cheia com a câmera num canto (cerca de 30% da largura); câmera cheia só na abertura.
- Troca de assunto: animação curta + whoosh, com o corte escondido num preto rápido.
- Primeiro tópico vai para aprovação; o resto só depois do "ok".

## 4. Cortes verticais de live ou reunião
Escolha os trechos com começo, meio e fim (proponha mais do que o necessário e deixe o usuário escolher). Formato 9:16: gancho em cima, vídeo no meio, legenda e chamada embaixo. Recorte a interface da reunião (nomes, chat). Confira cada quadro por dado pessoal.

## 5. Antes de entregar
- Extraia quadros a cada 2 s e **olhe**: texto cortado na borda (margem abaixo de 7% está apertada) e fundo preto de mídia quebrada só aparecem no vídeo final.
- O quadro 0 é a capa do Reel: tem de ser uma imagem completa.
- Volume da fala comparado com o último vídeo aprovado do mesmo perfil. Se estiver baixo, proponha subir com limitador (refaz só o áudio).
- Trocar trilha não exige renderizar de novo: junte o vídeo copiado com o áudio novo.
- Privacidade: gravação de tela, print e reunião passam por leitura de texto (OCR) em todos os quadros, procurando telefone, e-mail, nome de cliente, preço de outra oferta.
- Reduza para postar: 1080 de largura, e até 9,5 MB quando o envio tiver limite de 10 MB.
- Feche com `/coffee:entregar`. Exportar de novo, publicar ou enviar só com o "pode" do usuário.

## Para finalizar no CapCut
Entregue: os cortes (um arquivo curto por trecho, MP4 H.264 a 30 fps), a legenda em `.srt` com o texto revisado, a trilha e os efeitos com o segundo de cada um. Depois que o usuário exportar, confira e reduza o MP4.

## Ferramentas Coffee
Em `${CLAUDE_PLUGIN_ROOT}/ferramentas/video/` (rode com `python`, de qualquer pasta):
| Ferramenta | Para quê |
|---|---|
| `transcreve.py video.mp4 --dica "nomes"` | fala em texto com tempo por palavra + `.srt` (Whisper local, grátis) |
| `recomecos.py video.json --leitura folha.txt` | folha de leitura numerada com sugestões de recomeço |
| `recomecos.py video.json --manual cortes.json --trechos trechos.json` | trechos que ficam, com os respiros cortados |
| `sincroniza.py camera.mp4 tela.mp4` | atraso entre câmera e tela pelo som |
| `corta.py camera.mp4 trechos.json cortes/ --tela tela.mp4 --desloc X` | um arquivo curto por trecho, câmera e tela juntas |
| `quadros.py final.mp4 quadros/ --fundo "#101010"` | quadros para olhar + margem até a borda |
| `mede_fala.py final.mp4 --comparar aprovado.mp4` | volume da fala, se já tem música, comparação com o aprovado |
| `reduz.py final.mp4 [--ate-mb 9.5]` | versão leve para postar |
Trocar trilha sem renderizar: `ferramentas/motion/finaliza.py video.mp4 novo-mix.wav`.
