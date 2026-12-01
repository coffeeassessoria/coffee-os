# Padrão Coffee de Arte

Ofício para toda arte estática (post, carrossel, story, capa, banner, peça de campanha). Vale para `/coffee:post`, `/coffee:carrossel` e qualquer arte de cliente. Complementa `QUALIDADE.md`.

## O segredo é o guia do cliente
Antes da primeira arte de um cliente, rode `/coffee:guia-visual`. Cada peça segue o guia e é conferida contra ele, não no gosto.

## Antes de compor
1. Leia o `CLIENTE.md` (inclusive "Nunca usar") e o `marca.md` do cliente.
2. Pergunte numa mensagem só tudo o que a peça anuncia e ninguém disse: data, preço, vagas, contato, formato, quantas peças. **Contato, preço, data, números e logo nunca entram inventados**: o que não foi confirmado fica fora.
3. Se você escreveu algum texto da peça, liste-o como "texto nosso, a confirmar", frase por frase (inclusive rótulos como "Link na bio").
4. **Saúde** (psicologia, estética, nutrição): nada de diagnóstico, promessa de cura ou remédio. Em tema de depressão ou crise, uma linha de apoio na legenda (no Brasil, CVV 188) e chamada sem "comente".
5. Imagens: primeiro as fotos reais e aprovadas do cliente. Foto que não existe vai pela skill `/coffee:fotos-ia` (paga: preço e "sim" antes). Num lote, cada foto usada uma vez só; anote no `CLIENTE.md`.
6. Fonte da marca instalada? Fonte ausente vira Arial sem avisar. Confira antes e use a substituta anotada no guia.

## Propostas
Para campanha ou cliente novo, faça 2 ou 3 propostas rápidas, cada uma com uma **ideia** diferente (não só outra cor). Três ideias que costumam funcionar: **foto + faixas**, **diagonal**, **cartaz tipográfico**. Escolha uma pelo checklist e pode trazer o melhor bloco de outra. Só a vencedora vira peça final.

## Peça fechada (antes de mostrar)
- **Prioridade é tamanho**: data, preço e chamada grandes; nunca em letra de rodapé. Contato que o cliente quer "maior" vira faixa própria.
- **Conteúdo que não cabe é problema de layout**, não de texto. Mude o layout em vez de cortar a mensagem.
- **Arranjo diferente a cada peça** da série. Versão de uma peça antiga (turma nova) mantém o layout original.
- Título com espaço natural (sem justificar à força); símbolos como "º" conferidos em tamanho grande; mãos e objetos da foto nunca cortados; botão que parece botão.
- **Contraste mínimo 4,5:1** medido contra o pior trecho do fundo atrás de cada texto. Entre 3 e 4,5:1, só em texto grande.
- **Cor de destaque é rara**: base neutra, destaque só no que precisa puxar o olho (palavra-chave, preço, botão), uma vez por peça.
- **Chamada sem "comente X"**: salvar, enviar a alguém, link na bio. Nunca desenhe botão ou ícone da interface do Instagram (anúncio é recusado).
- **Bordas**: nada essencial nos 48 px das bordas. Post 3:4 (1080x1440): ao publicar, escolha o corte "Original". Story e anúncio 9:16: oferta e botão acima da faixa de baixo.
- **Modelo é fonte de elementos, não formulário**: de um PSD ou template, aproveite foto, logo, paleta e fonte, e componha do zero se o conteúdo novo tem outra forma. Nunca salve por cima do arquivo do cliente.
- **A IA nunca desenha marca nem texto**: logo é sempre o arquivo oficial.
- Grão fino por cima (bem leve) tira o ar de "template". Meça no PNG final, não na prévia.
- Feed e story da mesma peça mudam juntos.

## Arte que vende serviço feito com IA
Mostre a peça real do começo ao fim, cada bloco com sua prova, e um selo honesto "ESTA FOTO FOI FEITA COM IA" sobre a foto gerada.

## O mês inteiro (dado, não código)
Os posts do mês viram uma lista (`mes.json` ou planilha): uma linha por post com texto, foto e layout. O que vale para todos (contato no rodapé, cor) fica num bloco comum. "Troca a cor em todas" é mudar uma linha e refazer o lote, guardando o lote anterior numa pasta com data.

## Entrega
PNG final + arquivo editável (Affinity, Canva, Figma ou HTML) com o mesmo nome, camadas com nome e texto editável. Nunca por cima de uma entrega existente. Feche com `/coffee:entregar`.

## Ferramenta
Qualquer uma serve: HTML renderizado para PNG (padrão, de graça), Affinity (se o usuário tiver e ligar o servidor MCP do app), Canva ou Figma por conector. Desenhar em HTML primeiro e montar a vencedora na ferramenta final funciona bem.

## Ferramentas
`ferramentas/arte/contraste.py arte.png regioes.json` mede o contraste de cada texto no PNG final; `ferramentas/arte/paleta.py` mede cores.
