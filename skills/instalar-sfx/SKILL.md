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
- Python: `python3 --version` (no Windows, tente `py --version`).
- Git: `git --version`. Se faltar, diga em uma frase o que é e onde baixar (git-scm.com) e espere o usuário confirmar a instalação.

## 2. Baixar e catalogar
Rode (no Windows troque `python3` por `py`):
```bash
python3 "${CLAUDE_PLUGIN_ROOT}/scripts/instalar_sfx.py"
```
O script baixa a biblioteca para `~/Documents/coffee-os/sfx` (ou atualiza, se já existir) e cria `catalogo-sfx.json` com cada efeito, a categoria (nome da pasta) e a duração.

## 3. Se der erro
- `FALTA_GIT`: volte ao passo 1.
- `FALHA_DOWNLOAD`: o computador ainda não tem acesso ao repositório de efeitos. Explique em três passos simples: (1) o acesso aos efeitos vem com a compra do Coffee OS; (2) confira se o convite do GitHub foi aceito no e-mail; (3) rode `gh auth login` ou faça login no GitHub Desktop e tente de novo. Nunca peça a senha ou o token no chat.
- Catálogo com 0 efeitos: os arquivos grandes não vieram. Rode `git lfs install` e depois `python3 "${CLAUDE_PLUGIN_ROOT}/scripts/instalar_sfx.py"` de novo.

## 4. Fechar
Diga só: quantos efeitos foram catalogados, em quais categorias, e que as skills de motion já vão usar esses sons. Se o passo falhou, diga que o Coffee OS funciona sem os efeitos e como acrescentar depois (rodar `/coffee:instalar-sfx`).
