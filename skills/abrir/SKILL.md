---
name: abrir
description: >
  Abre o dia de trabalho: resume em poucas linhas o negócio, o foco atual e as pendências
  comerciais (leads e clientes em clientes/) e pergunta o que fazer. Use quando o usuário disser
  "abrir", "bom dia", "começar o dia", "o que temos hoje" ou rodar /coffee:abrir.
---

# /coffee:abrir: abertura do dia

Curto. O objetivo é o usuário começar a trabalhar em menos de 30 segundos.

1. A memória de `_coffee/` já está no contexto. Se ela estiver vazia (não existe `_coffee/` ou os campos estão em branco), responda só: "O Coffee ainda não conhece o seu negócio. Quer rodar o /coffee:instalar agora?" e pare.
2. Se o módulo comercial estiver ativo e existir `comercial/pipeline.csv`, conte: leads com próxima ação vencida ou para hoje, propostas abertas e reuniões de hoje. Se estiver em stand-by, não fale de vendas.
3. Responda neste formato, no máximo 6 linhas:

```
☕ [Nome do negócio]: [o que vende, em até 8 palavras]
Foco: [meta atual]
Comercial: [N ações para hoje, N propostas abertas | linha omitida se o módulo estiver em stand-by]

Sugestão de hoje: [uma ação comercial concreta ligada ao foco]
O que vamos fazer?
```

Não liste arquivos lidos nem explique o que fez.
