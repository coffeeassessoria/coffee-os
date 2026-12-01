---
name: abrir
description: >
  Abre o dia com o Guia do Coffee OS. Na primeira vez dá as boas-vindas e faz 3 perguntas sobre o
  negócio. Nos outros dias diz o que fazer hoje (posts, ofertas vencendo, rotina da semana) e já
  sugere o comando. Use quando o usuário disser "abrir", "bom dia", "começar o dia", "o que temos
  hoje", "o que eu faço hoje" ou rodar /coffee:abrir ou /abrir.
---

# /abrir: o Guia abre o dia

Curto. A pessoa começa a trabalhar em menos de 30 segundos.

1. Rode `node --no-warnings "${CLAUDE_PLUGIN_ROOT}/scripts/coffee-db.mjs" dia`. Se der erro de pasta ou de banco, rode antes `node --no-warnings "${CLAUDE_PLUGIN_ROOT}/scripts/coffee-db.mjs" init` (liga a pasta sem
   apagar nada) e repita. Se o erro falar de Node antigo, diga isso em uma frase e pare.
2. Se `primeira_vez` for `true`: siga `${CLAUDE_PLUGIN_ROOT}/guia/boas-vindas.md` e pare aqui.
3. Senão, responda assim (no máximo 10 linhas):

```
[mensagem]                       <- campo "mensagem", sem mudar números
Seu dia a dia:
Segunda: planejar semana -> /planejamento
Terça: post do dia -> /post
Quarta: ensinar algo -> /carrossel
Quinta: anunciar -> /campanha-ads
Sexta: revisar o que vendeu -> resumo
Sábado: oferta no zap -> /zap
```
   Marque o dia de hoje com 👉 no começo da linha.
4. Logo abaixo, mostre o comando de hoje já montado num bloco de código (use `sugerir` com a tarefa
   do dia, ou os itens de `posts_hoje`) e pergunte "Posso gerar?".
5. Sexta: mostre o `resumo_semana` em até 4 linhas (o que foi gerado, agenda feita e pendente,
   ofertas). Não invente venda: pergunte "Quanto vendeu essa semana?" e, se a pessoa responder,
   anote em `_coffee/foco.md` na linha da meta.
6. Se o módulo comercial estiver ativo e existir `comercial/pipeline.csv`, acrescente uma linha:
   "Comercial: N ações para hoje, N propostas abertas". Em stand-by, não fale de vendas.
7. Feche com: "Travou? Digite /ajuda para ver os 8 comandos."

Não liste arquivos lidos nem explique o que fez. A partir daqui, siga
`${CLAUDE_PLUGIN_ROOT}/comandos/guia.md` em todo pedido livre.
