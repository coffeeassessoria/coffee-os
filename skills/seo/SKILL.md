---
name: seo
description: >
  Plano de SEO local e de presença em buscas com IA (GEO): o que as pessoas procuram, como os concorrentes
  aparecem, Google Perfil da Empresa, ajustes no site e pauta de conteúdo. Use quando o usuário disser
  "SEO", "aparecer no Google", "aparecer no ChatGPT", "palavras-chave", "Google Meu Negócio" ou rodar /coffee:seo.
---

# /coffee:seo: aparecer quando o cliente procura

Siga o Padrão Coffee. Só use dados que você conseguiu ver (busca na web, site, arquivos do usuário). Quando um número for estimativa, escreva "estimativa". Nunca invente volume de busca.

## 1. Base
Leia `_coffee/negocio.md` (o que vende, cidade/região, público). Pergunte só o que faltar: site (link) e até 3 concorrentes que o dono conhece.

## 2. Demanda (o que o cliente digita)
Liste 15 a 25 buscas reais em 3 grupos: **comprar agora** ("[serviço] perto de mim", "[serviço] [bairro]"), **comparar** ("melhor [serviço] em [cidade]", "preço de [serviço]") e **dúvida** ("como...", "quanto custa..."). Se tiver busca na web, confira as sugestões e as perguntas "As pessoas também perguntam".

## 3. Concorrência
Para as 5 buscas mais importantes, veja quem aparece no topo e no mapa. Anote: nota e número de avaliações, se tem site, fotos, posts recentes. Diga em 3 linhas o que eles fazem que o negócio não faz.

## 4. Plano em 4 frentes (com prioridade)
1. **Google Perfil da Empresa:** categoria principal certa, serviços com preço quando possível, 10+ fotos reais, horário, perguntas e respostas, 1 post por semana, pedir avaliação a todo cliente satisfeito (use /coffee:responder-avaliacoes para as respostas).
2. **Site:** título e descrição de cada página com a busca principal + cidade, uma página por serviço, telefone/WhatsApp clicável, endereço igual ao do Google, página carrega rápido no celular.
3. **GEO (respostas de IA):** página de perguntas frequentes com respostas diretas de 2 a 3 frases, dados concretos (preço a partir de, prazo, área atendida), nome do negócio escrito igual em todo lugar.
4. **Conteúdo:** 8 pautas de artigo ou post respondendo as buscas de dúvida. Ofereça mandar para /coffee:planejamento.

## 5. Se o plano inclui site novo ou refeito
- **1 página = 1 intenção = 1 palavra principal.** Entregue o mapa do site (páginas, palavra de cada uma) antes de qualquer código.
- Por página: 1 palavra principal, 5 secundárias, 10 de cauda longa. Negócio local: páginas por cidade ou bairro atendido.
- URL limpa (`/implante-dentario-em-sinop-mt`), title de 50 a 60 caracteres, description de 140 a 155, H1 único com a palavra principal (e a cidade, se for local).
- Primeiro parágrafo responde a busca em até 2 frases. H2 e H3 com as perguntas reais dos clientes. FAQ com marcação FAQPage.
- Toda página de serviço linka para 2 páginas relacionadas. Chamada para ação no topo, meio e fim.
- Canonical, Open Graph, JSON-LD (LocalBusiness com endereço, telefone e área atendida), `sitemap.xml` e `robots.txt`.
- Imagens WebP com texto alternativo descritivo e largura e altura definidas.
- **Nome, endereço e telefone idênticos** no site, no Google Perfil da Empresa e no rodapé.
- Depoimentos só reais, com nome e cidade. Nunca copie texto de concorrente.
- A página em si sai pela `/coffee:landing-page` e vai ao ar pela `/coffee:publicar-site`.

## 6. Entregar
Salve `entregas/seo-[data].md` com: resumo de 5 linhas, tabela de buscas, comparação com concorrentes, checklist das 4 frentes (marcável) e as 3 ações desta semana. Na conversa, mostre só o resumo e as 3 ações.
