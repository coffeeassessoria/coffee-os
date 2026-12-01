---
name: atualizar
description: >
  Revisa e atualiza a memória do negócio (_coffee/) com o que mudou: oferta, preços, foco do mês, tom de voz,
  aprendizados. Use quando o usuário disser "atualizar memória", "mudou o preço", "nova meta", "lembra disso"
  ou rodar /coffee:atualizar. Também ao fim de um trabalho grande, se algo importante mudou.
---

# /coffee:atualizar: memória em dia

Siga o Padrão Coffee: só salve mudanças duradouras e **pergunte antes de salvar**.

1. Leia `_coffee/negocio.md`, `voz.md`, `foco.md`, `comercial.md`, `modulos.md` e `identidade/marca.md`.
2. Procure o que mudou, nesta ordem: o que o usuário acabou de dizer; entregas recentes em `entregas/` e `clientes/*/HISTORICO.md`; `comercial/pipeline.csv` (ofertas que mais fecham, objeções que mais aparecem).
3. Mostre uma lista curta: `arquivo: o que muda (antes > depois)`. No máximo 8 itens. Nada de reescrever o arquivo inteiro.
4. Com o ok, aplique só esses trechos. Datas sempre absolutas (ex.: "meta de dezembro de 2026", não "este mês").
5. Se o foco do mês venceu, pergunte a meta nova antes de qualquer outra coisa.
Nunca salve senha, token, chave ou dado pessoal de cliente final na memória.
