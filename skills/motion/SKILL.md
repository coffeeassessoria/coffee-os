---
name: motion
description: >
  Cria vídeos motion design de produto, app ou oferta (sem narração) em camadas com aprovação: briefing,
  texto de tela, telas paradas, animação cena a cena e som com a biblioteca Coffee SFX. Use quando o usuário
  disser "vídeo motion", "animação do produto", "vídeo do app", "motion" ou rodar /coffee:motion.
---

# /coffee:motion: vídeo motion sem narração

Siga o Padrão Coffee. Princípio: não existe prompt milagroso. Vídeo bom sai de camadas, cada uma aprovada antes da próxima. Quem conduz é o movimento: cada cena entrega movimento para a seguinte.

## Ferramentas
- Animação em HTML/CSS/JS (ou Remotion, se o projeto já usar). Renderize os quadros com Playwright e junte com `ffmpeg`. Confira antes se `ffmpeg` e Node existem; se faltar algo, explique o que instalar e por quê, e entregue o briefing, o roteiro e as telas paradas enquanto isso.
- Sons: biblioteca Coffee SFX em `~/Documents/coffee-os/sfx` (catálogo `catalogo-sfx.json` e `CATALOGO-PICOS.csv` com o pico de cada efeito). Se não existir, ofereça /coffee:instalar-sfx.
- Marca: `identidade/marca.md` e a logo vetorial do cliente. Nunca redesenhe a logo.

## Etapa 0: coletar o produto
Leia a fonte (site, landing, catálogo, prints). Extraia: o que é, público, dor, proposta de valor, 3 a 5 benefícios, preço ou oferta, chamada final, cores, fontes, logo, fotos reais. Procure no projeto componentes já prontos (câmera, cursor, clique, transições) e reutilize.

## Etapa 1: briefing (responder tudo antes de animar)
1. Produto em 1 frase. 2. Objetivo do vídeo. 3. Frase de fecho (slogan). 4. Arco: desejo, pedido, busca, escolha, ação, resultado, marca. 5. Referências visuais. 6. Interface: **elementos, não telas** (card, botão, carrinho, selo, calendário em close; nunca recriar o app inteiro). 7. Identidade: 1 cor de destaque + neutros; 1 fonte de interface + 1 mono para dados. 8. Logo vetorial original. 9. Ritmo dinâmico, vindo da trilha e dos efeitos. 10. Formato padrão 1080x1920, 30 fps, até 30 s. 11. Interação com cursor, não dedo.
Mostre o briefing e espere aprovação.

## Etapa 2: texto de tela
Tabela Momento | Texto (gancho, pedido, busca, produto, ação, frase-ponte, resultado, fecho). Inclua 1 ou 2 frases-ponte que digam o que a interface sozinha não diz. Aprove antes das telas.

## Etapa 3: telas como imagem parada
- Cada tela primeiro em HTML estático com fontes e medidas reais; renderize em PNG e aprove.
- As medidas da tela aprovada viram as da animação, lidas por script (nada a olho).
- Texto e botões ficam vivos; só vidro, luz e fundo desfocado viram imagem.
- Card branco em fundo claro: borda finíssima + sombra em 2 camadas (curta e longa).
- Fotos: reais ou de banco gratuito. Gerar imagem com IA só com o ok do usuário (pode ter custo).

## Etapa 4: animação, uma cena por vez
Aprove cada cena antes da próxima.

| O quê | Regra |
|---|---|
| Entrada | Mola: passa um pouco do ponto e volta. Nada pousa duro |
| Saída | Acelerando, em cascata |
| Sequência | Encadeada: a próxima ação começa antes da anterior terminar |
| Corte | No meio da ação; a cena seguinte já começa andando |
| Repouso | Nunca parado: a câmera segue num zoom lento |
| Clique | Primeiro sai o que vai ser coberto, depois o elemento se transforma |
| Cursor | Entra e sai por fora da tela, anda em arco, passa do alvo, flutua esperando |
| Transformação | Nada troca seco: o elemento nasce de quem o origina |

Erro número 1: curva que freia até parar e congela no último quadro.

Transições que funcionam: ícone que voa e vira botão; modal que nasce do botão; botão que vira bolinha que escreve a próxima frase; lupa que revela o conteúdo e vira check; foto que toma a tela; card que vira galeria; botão que estica, vira selo, vira ponto, vira fundo; ponto que toma a tela e vira o fundo da logo.

Efeitos: pop, cascata, varredura de cor por máscara, palavras que abrem espaço, foco por desfoque, digitação, skeleton com brilho, galeria em fita, rota que se desenha, logo em linha única que entrega ao vetor original.

## Etapa 5: som (por último)
- Trilha instrumental com BPM definido (130 a 135 para ritmo dinâmico), começando no trecho de maior energia e terminando junto com a logo. Use só trilhas com licença para uso comercial.
- Efeitos da biblioteca Coffee SFX escolhidos por cena, com 2 ou 3 candidatos na timeline.
- **Alinhe cada efeito pelo pico** (coluna "Pico em (s)" do catálogo), não pelo início do arquivo.
- Digitação: 1 toque por letra que surge, variando levemente tom e volume.
- Evite repetir o mesmo arquivo seguido.

## Checklist final
Briefing aprovado; texto fechado; telas aprovadas; fotos coerentes; logo original; cenas aprovadas uma a uma; um elemento vira o próximo; nada congela; som amarrado à imagem. Entregue o MP4 em `entregas/motion-[nome]/` com o projeto editável ao lado.
