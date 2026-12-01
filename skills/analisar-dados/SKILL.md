---
name: analisar-dados
description: >
  Lê uma planilha ou arquivo de dados (CSV, Excel, JSON, TXT) e devolve um resumo executivo com os números
  que importam, tendências e o que fazer. Use quando o usuário mandar uma planilha, disser "analisa esses dados",
  "o que essa planilha mostra" ou rodar /coffee:analisar-dados.
---

# /coffee:analisar-dados

Siga o Padrão Coffee. Dados de clientes ficam no computador: não envie para serviços externos.

1. **Abrir com segurança:** confira colunas, quantidade de linhas, datas e campos vazios. Se o arquivo for grande, use um script (Python ou Node) em vez de ler tudo na conversa. Mostre em 2 linhas o que o arquivo contém e pergunte o que o usuário quer descobrir, se não disse.
2. **Calcular** só o que responde a pergunta: totais, médias, variação entre períodos, top 5 e piores 5, participação de cada item. Confira as contas uma segunda vez antes de mostrar.
3. **Explicar em linguagem de dono:** "As vendas de sábado caíram 18% em outubro, puxadas pelo produto X", não jargão estatístico. Separe fato (o número) de hipótese (o possível motivo).
4. **Entregar:**
   - Na conversa: 5 achados em uma linha cada + 3 ações sugeridas.
   - Em `entregas/analise-[tema]-[data].md`: tabelas e, se ajudar, um gráfico em HTML simples nas cores de `identidade/marca.md`.
5. Se os dados tiverem problema (datas misturadas, duplicados, colunas vazias), avise o que encontrou e como isso afeta a conclusão.
