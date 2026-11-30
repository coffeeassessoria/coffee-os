---
name: instalar-sfx
description: >
  Baixa ou atualiza a biblioteca de efeitos sonoros (SFX) do Coffee OS e gera o catálogo usado
  pelas skills de motion. Use quando o usuário disser "instalar os efeitos", "baixar SFX",
  "atualizar sons", quando uma skill de motion não achar ~/Documents/coffee-os/sfx/catalogo-sfx.json,
  ou ao rodar /coffee:instalar-sfx.
---

# /coffee:instalar-sfx: biblioteca de efeitos sonoros

Siga o Padrão Coffee: português simples, nunca pedir senha ou token, se um passo falhar seguir e explicar no fim.

## 1. Conferir o que precisa
- Python: `python3 --version` (no Windows, tente `py --version`). Não precisa de git nem de login: os sons vêm em pacotes .zip de um link de download.
- Espaço livre: confira se há pelo menos 3 vezes o tamanho dos pacotes (somando os `mb` de `${CLAUDE_PLUGIN_ROOT}/sfx/manifesto.json`). Se faltar, avise antes de começar.

## 2. Baixar e catalogar
Rode (no Windows troque `python3` por `py`):
```bash
python3 "${CLAUDE_PLUGIN_ROOT}/scripts/instalar_sfx.py"
```
O script baixa cada pacote para `~/Documents/coffee-os/sfx`, confere se o arquivo chegou inteiro, descompacta e cria `catalogo-sfx.json` (efeito, categoria, grupo e duração). Pacotes já instalados são pulados, então rodar de novo só baixa o que for novo. Pode demorar: avise o usuário e não interrompa.

Se o usuário já tem os sons numa pasta, use `--origem "CAMINHO"` para só catalogar, sem baixar.

## 3. Se der erro
- `SEM_PACOTES`: o Coffee OS ainda não publicou os links dos efeitos. Diga que o kit funciona sem eles e que basta rodar `/coffee:instalar-sfx` depois de atualizar o plugin.
- `PACOTES_COM_FALHA` com "abriu uma página": o link do Drive saiu do ar ou atingiu o limite de downloads do dia. Peça para tentar de novo mais tarde; se continuar, avisar o suporte da Coffee.
- "veio diferente do esperado": a internet caiu no meio. Rode de novo: o script baixa só o que faltou.

## 4. Fechar
Diga só: quantos efeitos foram catalogados, em quais categorias, e que as skills de motion já vão usar esses sons. Se algum pacote falhou, diga qual e que o resto já está pronto.
