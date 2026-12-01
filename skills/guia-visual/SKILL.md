---
name: guia-visual
description: >
  Mede o que um cliente já publica e transforma isso num guia visual (cores, fontes, layouts, fotos, tom)
  que toda arte passa a seguir, ou cria uma identidade nova a partir de referências. Use quando o usuário
  disser "guia visual do cliente", "identidade do cliente", "padrão das artes", "manual da marca" ou rodar
  /coffee:guia-visual. Rode antes da primeira arte de um cliente novo.
---

# /coffee:guia-visual

Siga o Padrão Coffee, `padrao/QUALIDADE.md` e `padrao/ARTE.md`.

1. **Junte o material**: perfil do Instagram, site, artes antigas, logo em arquivo, PSDs. Peça ao usuário o que faltar, numa mensagem só. Material vai para `clientes/<nome>/materiais/`.
2. **Meça, não chute**:
   - Cores: extraia a paleta das artes e da logo com código (as 5 a 8 cores mais usadas, em hex). Dê um papel a cada uma: fundo, texto, destaque, apoio.
   - Fontes: identifique pelo arquivo ou pelo site (CSS). Se não der, proponha a mais próxima e marque como "a confirmar".
   - Layouts: quais arranjos se repetem (foto com faixa, texto grande, carrossel editorial), margens, onde fica a logo.
   - Fotos: estilo (real, produto, pessoa, ambiente), luz, enquadramento.
   - Tom: 5 frases típicas do cliente e palavras que ele usa ou evita.
3. **Escreva `clientes/<nome>/marca.md`** no mesmo formato de `identidade/marca.md`, com: paleta por papel, fontes (e substituta), 3 layouts base, regras de foto, tom, o que nunca fazer. Cada item com a origem (de qual arte ou arquivo veio).
4. **Cliente sem identidade**: peça 3 a 5 referências de que ele gosta, extraia o que elas têm em comum e proponha 2 caminhos de identidade (paleta + fontes + uma arte de exemplo cada). O cliente escolhe.
5. **Peça de teste**: faça uma arte simples seguindo o guia e mostre ao lado de uma arte antiga do cliente. Ajuste o guia com o retorno.
6. Feche com 3 linhas: onde está o guia, o que ficou "a confirmar" e o próximo passo (ex.: /coffee:planejamento ou /coffee:carrossel).

## Ferramentas Coffee
`python "${CLAUDE_PLUGIN_ROOT}/ferramentas/arte/paleta.py" arte1.png arte2.png logo.png` mede as cores mais usadas.
