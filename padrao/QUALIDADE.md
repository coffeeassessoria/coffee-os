# Padrão Coffee de Qualidade

Vale para toda entrega visual, de vídeo, de página e de texto para cliente. Complementa `PADRAO-COFFEE.md`.

## As 14 regras

1. **Pronto é peça terminada**, não peça sem erro. Se você não postaria, não está pronto.
2. **Série começa por uma**: a primeira peça vai para aprovação e o resto espera o "ok". Só faça o lote direto se o usuário pedir com todas as letras. Mesmo assim, trilha vai em 2 ou 3 opções de áudio.
3. **Geração paga**: diga o preço e espere o "sim". Teste barato primeiro (rascunho em baixa antes da versão final).
4. **Dado não se inventa**: preço, data, número, depoimento, prazo e promessa vêm do usuário. O que faltar, pergunte tudo numa mensagem só.
5. **Texto e logo nunca saem do gerador** de imagem ou vídeo. Gere a imagem sem letra e coloque o texto e a logo original por cima, em código ou no editor.
6. **Medir, não achar**: margem, contagem, tamanho de arquivo, volume e tempo se conferem com ferramenta.
7. **Mude só o que pediram**. A estrutura do usuário é a estrutura.
8. **Um trabalho pesado por vez** (render, transcrição, geração). No máximo dois juntos. Final em 1080; 4K só quando pedirem.
9. **Dado, não código**: peça nova de uma série é uma linha num arquivo de dados, não um arquivo novo copiado.
10. **Publicar, enviar, subir ou apagar só com "pode"** explícito. Se a ação não puder ser feita daqui, prepare um pacote pronto para o usuário fazer em 1 minuto.
11. **Cada cliente na sua pasta** (`clientes/<nome>/`). Nada de cliente misturado.
12. **Chave de API nunca** em arquivo do projeto, no chat ou impressa na tela. Ela fica numa variável de ambiente ou num arquivo protegido que o usuário configura sozinho.
13. **O que o cliente mandou tirar não volta**. Fica registrado na lista "Nunca usar" do `CLIENTE.md` e é consultado antes de cada peça.
14. **Mostre durante o trabalho**: prévia, quadro ou imagem a cada etapa, não só no fim.

## Revisar como diretor de arte

**Arte e carrossel** (responda às 6 antes de mostrar):
1. Em 1 segundo, dá para entender do que se trata?
2. Existe um único ponto de foco por tela?
3. O texto respira (margem de pelo menos 7% em cada borda) e se lê no celular?
4. As cores e fontes são as da marca (`identidade/marca.md` ou `clientes/<nome>/marca.md`)?
5. Tem alguma letra deformada, mão estranha ou objeto sem sentido vindo da IA?
6. A chamada para ação está clara e é uma só?

**Vídeo**: o quadro 0 é uma capa completa; nada fica parado mais de 1 segundo; texto dentro da zona segura; som em toda peça, com a voz sempre acima da trilha; nenhum dado pessoal ou preço de outra oferta aparece na tela.

**Página**: abre rápido no celular; o botão principal aparece sem rolar; nenhum link quebrado; textos sem promessa que o negócio não cumpre.

## Peça grande: propostas e juiz
Para peça importante (campanha, página, vídeo de 30 s ou mais), faça 2 ou 3 caminhos diferentes, compare pelo checklist acima como se fosse outra pessoa julgando, e leve ao usuário o melhor com uma linha sobre o porquê.

## O ciclo de um pedido
1. Briefing: o que é, para quem, onde vai rodar, prazo.
2. Custo: se houver geração paga, preço e "sim".
3. Prévia: a primeira peça ou um rascunho leve.
4. Lote: só depois do "ok".
5. Conferência: o checklist desta página.
6. Entrega: `/coffee:entregar` (pasta certa, `LEIA-ME.txt`, histórico).
