# Como gerar imagens melhores: conecte a SUA conta

O Coffee OS nunca gera imagem com conta ou crédito da Coffee. Você escolhe o caminho:

## Caminho 1: sem gastar nada (o próprio Claude)
O Claude não desenha foto, mas monta muita coisa sozinho e de graça:
- arte completa em HTML ou SVG (post, carrossel, capa, banner), com a sua marca;
- ícones, formas, gráficos, mockups e tipografia em vetor;
- montagem com as suas fotos reais (recorte, cor da marca, sombra) pelas ferramentas Coffee.
Para foto de pessoa, cena realista ou objeto 3D, use um dos caminhos abaixo.

## Caminho 2: sua chave de API (a ferramenta Coffee gera para você)
O custo cai na **sua** conta do provedor. Confira o preço na página oficial antes de usar.

**Google Gemini (bom para foto fiel de pessoa a partir de referências)**
1. Entre em https://aistudio.google.com/apikey com sua conta Google e clique em "Create API key".
2. Ative o faturamento no Google Cloud se o painel pedir.
3. Crie o arquivo `chaves.env` dentro da pasta `.coffee` da sua pasta de usuário (Windows: `C:\Users\SEU-NOME\.coffee\chaves.env`; Mac: `~/.coffee/chaves.env`) com a linha `GEMINI_API_KEY=sua-chave`.
4. Confira com `python ferramentas/confere_chave.py GEMINI_API_KEY` (mostra onde a chave está, nunca a chave).

**OpenAI / ChatGPT (bom para arte, objeto e edição)**
1. Entre em https://platform.openai.com/api-keys e crie uma chave. Coloque crédito em Billing.
2. No mesmo `chaves.env`, a linha `OPENAI_API_KEY=sua-chave`.
3. Confira com `python ferramentas/confere_chave.py OPENAI_API_KEY`.

Nunca cole a chave no chat. Se colar sem querer, apague a chave no painel do provedor e crie outra.

## Caminho 3: conector no Claude (sem chave, pela sua assinatura do serviço)
Higgsfield e Kairogen funcionam como conectores do Claude: você entra com a sua conta deles e o Claude pede as imagens e vídeos por lá, usando os créditos do **seu** plano.
1. No Claude (app ou site), abra Configurações > Conectores, procure "Higgsfield" ou "Kairogen" e clique em Conectar.
2. Faça login com a sua conta do serviço.
3. Peça normalmente ("gera a foto do produto com fundo laranja"). O Claude mostra o custo em créditos antes de gerar.

## Dicas para o melhor resultado (valem para todos)
- Escreva o pedido em frases descritivas, em inglês, e diga o formato (post 4:5, story 9:16).
- Para foto de pessoa: 3 a 5 fotos reais nítidas como referência, rosto grande no quadro.
- Nunca peça texto ou logo dentro da imagem: o Coffee coloca depois, por cima.
- Faça 1 prévia barata, aprove, e só então gere o resto.
- Revise mãos, rosto e se apareceu alguma marca inventada.
