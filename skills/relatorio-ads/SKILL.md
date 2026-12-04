---
name: relatorio-ads
description: >
  Relatório semanal ou mensal de anúncios (Meta Ads e Google Ads) a partir dos arquivos exportados:
  quanto gastou, quanto voltou, o que funciona e o que cortar. Use quando o usuário disser "relatório de anúncios",
  "como estão os ads", "ROI", "custo por lead", "relatório do mês", "relatório de performance" ou rodar /coffee:relatorio-ads.
---

# /coffee:relatorio-ads: os anúncios valeram a pena?

Siga o Padrão Coffee. Trabalhe só com os números dos arquivos. Nunca peça senha ou acesso à conta de anúncios.

## 1. Receber os dados
Peça o arquivo exportado (CSV ou Excel) e o período. Como exportar:
- **Meta:** Gerenciador de Anúncios > Relatórios > Exportar > CSV, nível "Anúncio".
- **Google:** Campanhas > Baixar > CSV.
Se o usuário tiver vendas ou leads fora da plataforma (planilha, `comercial/pipeline.csv`), use para calcular o retorno real.

## 2. Calcular
Por campanha e por anúncio: investimento, impressões, cliques, CTR, CPC, resultados (lead, mensagem, compra), custo por resultado e, se houver venda, retorno (receita ÷ investimento). Compare com o período anterior se ele vier no arquivo.

## 3. Ler os números (regras simples)
- Custo por resultado 30% acima da média da conta por 7 dias: candidato a pausar.
- CTR abaixo de 1% (Meta) ou 3% (Google pesquisa): criativo ou palavra fraca.
- Frequência acima de 3 (Meta): público cansado, trocar criativo.
- Melhor anúncio: o de menor custo por resultado com volume relevante. Sugira duplicar com variação.

## 4. Entregar
`entregas/relatorio-ads-[periodo].md` (e um gráfico simples em HTML se ajudar) com:
1. Resumo em 3 linhas: gastou X, trouxe Y resultados a Z cada, retorno W.
2. Tabela por campanha.
3. **Fazer agora:** no máximo 3 ações (pausar, aumentar verba, trocar criativo), cada uma com o motivo em números.
4. Ideias de novos criativos: ofereça /coffee:post ou /coffee:campanha-ads.
Nenhuma mudança é feita na conta: o dono aplica.

## Ferramenta Coffee
`python "${CLAUDE_PLUGIN_ROOT}/ferramentas/ads/relatorio_ads.py" export.csv --cpl-alvo 25` lê a exportação do Meta ou do Google (português ou inglês) e já marca os alertas. Revise a leitura antes de entregar.
