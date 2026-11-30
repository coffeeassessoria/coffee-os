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
2. Olhe `clientes/` e conte quantas pastas têm arquivo alterado nos últimos 7 dias. Se existir algum arquivo de leads ou funil, identifique quantos estão sem contato há mais tempo do que a cadência de `_coffee/comercial.md`.
3. Responda neste formato, no máximo 6 linhas:

```
☕ [Nome do negócio]: [o que vende, em até 8 palavras]
Foco: [meta atual]
Comercial: [N leads esperando follow-up | "nenhuma pendência registrada"]

Sugestão de hoje: [uma ação comercial concreta ligada ao foco]
O que vamos fazer?
```

Não liste arquivos lidos nem explique o que fez.
