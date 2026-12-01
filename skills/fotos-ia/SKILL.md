---
name: fotos-ia
description: >
  Gera fotos e imagens com IA com fidelidade: foto de uma pessoa real a partir das fotos de referência dela
  (com autorização), edição de foto já aprovada, cena de fundo, objeto 3D isolado para arte ou motion, e o
  acabamento antes da arte (corte, cor da marca, recorte com sombra). Use quando o usuário disser "arte com
  a minha foto", "foto do cliente", "gera fotos para o site", "gera uma cena", "objeto 3D", "põe óculos nele"
  ou rodar /coffee:fotos-ia. Geração é paga: preço e "sim" antes.
---

# /coffee:fotos-ia

Siga o Padrão Coffee e `padrao/QUALIDADE.md`. Prompt em inglês (o modelo entende melhor); conversa em português.

## 0. Escolha o caminho com o usuário
O Coffee OS **nunca gera imagem com conta ou crédito da Coffee**. Quando pedirem imagem, ofereça nesta ordem:
1. **Sem gastar nada**: o próprio Claude monta a arte em HTML ou SVG, com ícones, formas, tipografia e as fotos reais do usuário (recorte, cor da marca, sombra). Resolve a maioria dos posts.
2. **Chave do próprio usuário** (Google Gemini ou OpenAI): a ferramenta `gera_imagem.py` gera com a conta dele.
3. **Conector no Claude** (Higgsfield ou Kairogen): o usuário conecta a conta dele em Configurações > Conectores e você pede por lá, mostrando o custo em créditos antes.
Se ele ainda não tem nenhum conectado, mostre o passo a passo de `${CLAUDE_PLUGIN_ROOT}/ferramentas/imagem/CONECTAR.md` (com as dicas de melhor resultado) e siga pelo caminho 1 enquanto isso.

## Antes de tudo
- **É pago na conta do usuário.** Diga que existe custo, mande conferir o preço na página do provedor e espere o "sim". Nunca invente preço. Nunca peça a chave no chat.
- **Foto de pessoa real só com autorização dela.** Nunca foto de terceiro sem consentimento, nunca para enganar (documento, flagrante, depoimento falso), nunca como registro de algo que aconteceu (obra, evento, antes e depois).
- **Foto aprovada vale mais que foto nova.** Confira a pasta do cliente e a lista "Nunca usar" do `CLIENTE.md` primeiro. Quer só trocar roupa ou óculos? Edite a aprovada.

## 1. Referências (uma vez por pessoa)
- 3 a 5 fotos reais, rosto nítido, boa luz, sem óculos escuros: frente, três quartos, perfil. Se o rosto sair diferente, troque o perfil por outra de frente e um recorte ampliado do rosto.
- Guarde fora do projeto e de pastas compartilhadas (ex.: `~/Pictures/coffee-referencias/<pessoa>/`). Nunca no Git nem na pasta que vai para o cliente.
- Só fotos reais como referência de rosto (foto gerada como referência muda o rosto). Foto de outra pessoa nunca vai ao modelo: o estilo dela vira texto. Corte marcas d'água antes de enviar.

## 2. O prompt
- Frases descritivas, não lista de palavras soltas. Peça em positivo ("natural skin with visible pores").
- Diga qual imagem é o quê. Abra mandando copiar o rosto das fotos; poucos traços; um lembrete de identidade no fim.
- **Rosto grande e voltado para a câmera.** Rosto pequeno ou de costas vira outra pessoa. Se a arte precisa do rosto pequeno, gere grande e reduza.
- Enquadramento se resolve no corte, não no prompt. Nada cobrindo o cabelo. Expressão calma ("lips closed" para boca fechada).
- Óculos e joias em detalhe (material, cor, onde apoiam). Mãos: as duas no mesmo objeto ou uma fora do quadro, "exactly two hands, each attached to its own arm".
- Formato igual ao da arte (post 3:4 ou 4:5, story 9:16). Para capa com título, pessoa baixa e de lado, com espaço livre.
- Série do mês: mesma roupa, mesmo fundo, mesma luz, um acessório na cor de destaque da marca.
- Termine com: pele com poros, fios de cabelo, foto real sem retoque, lente 85mm, foco nos olhos, **no text, no logos**.

Template:
```
The first images are [the same person]. Keep their exact face, facial structure, skin tone and hair from the photos, fully recognizable, without beautifying or changing the identity.
A photorealistic [type of portrait] of this person, [framing, face large in frame], [gaze and calm expression]. [Clothing with material.] [Accessories and exact position.] [Hands, if any.]
[Background: color, gradient.] [Light: type, direction.]
Natural skin with visible pores and individual hair strands, like an unretouched editorial photo. Shot on a full-frame camera with an 85mm lens at f/2, sharp focus on the eyes. Clean image with no text or logos. [Vertical 4:5] format.
Final check on identity: [2 or 3 traits the model tends to change].
```
Salve prompts reaproveitáveis em `clientes/<nome>/prompts/`.

## 3. Cenas e objetos
- **Objeto isolado** em fundo branco puro, para recortar. Fosco, opaco e maciço ("solid, with no white areas"), colorido pelo significado, luz a 45 graus de cima e da esquerda. A sombra é desenhada na arte, não na imagem.
- **Frase sem pessoa**: um objeto que é a metáfora, legível em 1 segundo, sem nenhuma letra.
- Dinheiro é cédula, nunca moeda. Nada de números gravados (saem errados): "NO numbers". Nenhuma marca inventada; produto real do cliente é foto real.
- Fundo verde chapado ajuda a recortar cabelo sem halo.

## 4. Fluxo e custo
1. Prévia: 1 foto (ou 3 num lote), em qualidade baixa e barata quando der.
2. "Ok" do usuário, depois o resto. Conte de 3 a 4 gerações por foto entregue. No máximo 3 tentativas por foto; depois, a melhor vai como "melhor possível" com a ressalva escrita.
3. Salve em `clientes/<nome>/assets/fotos-ia/` com o prompt ao lado (`.prompt.txt`). Anote no `CLIENTE.md` quais foram aprovadas e onde foram usadas.

## 5. Revisão (antes de usar)
Lado a lado com a referência, nota de semelhança de 0 a 10 (8 ou mais aprova):
1. Rosto fiel (nariz, mandíbula, sobrancelha, barba, linha do cabelo), sem "embelezar".
2. **Mãos uma por uma**, ampliadas, seguindo cada braço até o ombro: exatamente duas, cinco dedos.
3. Sem texto, logo ou marca em roupa, fundo ou objeto.
4. Óculos e joias certos (aliança na mão certa).
5. Pose, roupa, luz e formato como pedido.
6. Pele com textura, não plástica.

## 6. Acabamento (grátis)
Corte para a proporção exata da peça pelo lado sem rosto nem mão. Corrija o fundo para a cor exata da marca. Recorte com sombra suave em camadas (contato e projeção, na cor de sombra da cena) para a pessoa "sair" do painel. Olhe o recorte a 200% e 400% sobre o fundo final. Edite sempre a partir da aprovada, nunca de edição em cima de edição.

## Armadilhas
Erro de acesso da API às vezes passa sozinho: espere antes de mexer em chave. Imagem colada no chat pode não estar em disco: confira o arquivo antes de enviar. Foto gerada nunca passa por foto real de obra, evento ou resultado.

## Ferramentas Coffee
Em `${CLAUDE_PLUGIN_ROOT}/ferramentas/imagem/` (chave: `ferramentas/confere_chave.py` diz onde está, nunca mostra):
| Ferramenta | Para quê |
|---|---|
| `gera_imagem.py --prompt-arquivo p.txt saida.png --ref ref1.jpg [--provedor gemini]` | gera ou edita com a chave do usuário (OpenAI ou Gemini); sem `--custo-ok` só mostra o pedido |
| `gera_imagem.py "objeto" obj.png --objeto` | objeto isolado com fundo transparente |
| `cor_da_marca.py foto.jpg saida.png --cor "#FF6B1A" --corte 1080x1440` | fundo na cor exata da marca, cortado na peça |
| `recorte_verde.py foto-verde.jpg pessoa.png --sombra` | recorte de fundo verde, com sombra |
| `acerta_tom.py aprovada.jpg editada.jpg saida.jpg` | devolve o tom da aprovada |
Preços: `ferramentas/custos.md`.
