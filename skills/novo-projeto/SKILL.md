---
name: novo-projeto
description: >
  Cria a pasta de um cliente ou projeto novo dentro do negócio, com ficha, briefing e pastas de entrega,
  depois de uma entrevista curta. Use quando o usuário disser "novo cliente", "novo projeto", "abrir pasta
  do cliente", "começar um job" ou rodar /coffee:novo-projeto.
---

# /coffee:novo-projeto

Siga o Padrão Coffee. Uma pergunta por vez, no máximo 6.

1. Pergunte: nome do cliente ou projeto; o que vamos entregar (site, posts, motion, tráfego, outro); prazo; quem aprova do lado do cliente; materiais que já existem (logo, fotos, site, acesso a redes); e o valor combinado, se o usuário quiser registrar.
2. Crie `clientes/[nome-em-minusculas-com-hifen]/` com:
   - `CLIENTE.md`: dados da entrevista, link do site e redes, cores e fontes (se souber), contato de quem aprova, observações.
   - `briefing.md`: objetivo, público, oferta, tom, referências, o que não pode (preencha o que souber e deixe o resto marcado com `[a definir]`).
   - `materiais/` (o que o cliente manda), `entregas/` (o que sai daqui), `HISTORICO.md` (data | entrega | status).
3. Se o projeto tiver marca própria, crie `clientes/[nome]/marca.md` no mesmo formato de `identidade/marca.md`. Nas entregas desse cliente, use a marca dele, não a do negócio.
4. Se o módulo comercial estiver ativo e o cliente estiver em `comercial/pipeline.csv`, atualize a etapa para `ganho`.
5. Feche com 3 linhas: pasta criada, o que falta receber do cliente e o primeiro comando sugerido (ex.: /coffee:planejamento ou /coffee:motion).
