---
name: novo-projeto
description: >
  Cria a pasta de um cliente ou projeto novo dentro do negócio, com ficha, briefing e pastas de entrega,
  depois de uma entrevista curta. Use quando o usuário disser "novo cliente", "novo projeto", "abrir pasta
  do cliente", "começar um job", "onboarding do cliente", "cliente novo fechou" ou rodar /coffee:novo-projeto.
---

# /coffee:novo-projeto

Siga o Padrão Coffee. Uma pergunta por vez, no máximo 6.

1. Pergunte: nome do cliente ou projeto; o que vamos entregar (site, posts, motion, tráfego, outro); prazo; quem aprova do lado do cliente; materiais que já existem (logo, fotos, site, acesso a redes); e o valor combinado, se o usuário quiser registrar.
2. Crie `clientes/[nome-em-minusculas-com-hifen]/` com:
   - `CLIENTE.md`, a ficha do cliente, com estas seções:
     1. Dados (nome, segmento, cidade, site, redes, contato de quem aprova).
     2. O que vendemos para ele (serviço, valor, prazo, recorrência).
     3. Público e oferta do cliente.
     4. Tom de voz (como ele fala, palavras que usa).
     5. Identidade (cores, fontes, logo: medidas a partir do material dele, nunca chutadas).
     6. Acessos (só onde ficam e quem tem; nunca a senha).
     7. Concorrentes e referências.
     8. Aprovado (o que já foi aprovado e por quê).
     9. Histórico de pedidos.
     10. **Nunca usar** (o que ele reprovou ou mandou tirar, com as palavras dele e a data).
     11. **Nunca dizer** (promessas, termos ou assuntos proibidos).
   - `briefing.md`: objetivo, público, oferta, tom, referências, o que não pode (preencha o que souber e deixe o resto marcado com `[a definir]`).
   - `materiais/` (o que o cliente manda), `entregas/` (o que sai daqui), `HISTORICO.md` (data | entrega | status).
3. Se o projeto tiver marca própria, crie `clientes/[nome]/marca.md` no mesmo formato de `identidade/marca.md`. Nas entregas desse cliente, use a marca dele, não a do negócio.
4. Se o módulo comercial estiver ativo e o cliente estiver em `comercial/pipeline.csv`, atualize a etapa para `ganho`.
5. Se faltou informação, crie `A-CONFIRMAR.md` com as perguntas em aberto e mande todas numa mensagem só.
6. Sugira uma peça de teste pequena antes do primeiro lote, para calibrar a identidade.
7. Feche com 3 linhas: pasta criada, o que falta receber do cliente e o primeiro comando sugerido (ex.: /coffee:planejamento ou /coffee:motion).
