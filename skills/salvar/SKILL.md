---
name: salvar
description: >
  Guarda uma versão do trabalho com git (ponto de restauração), e só envia para o GitHub quando o usuário
  pedir. Use quando o usuário disser "salvar", "fazer backup", "guardar versão", "subir para o GitHub"
  ou rodar /coffee:salvar.
---

# /coffee:salvar: ponto de restauração

Siga o Padrão Coffee. Nunca peça senha ou token: login no GitHub acontece pela janela oficial do navegador ou pelo `gh auth login`.

1. Se a pasta não tiver git (`git status` falha), explique em uma linha que o git guarda versões para poder voltar atrás e pergunte se pode ativar. Com o ok: `git init` e confira se o `.gitignore` do Coffee existe (ele protege `.env`, chaves e arquivos grandes).
2. Antes de salvar, confira o que vai entrar (`git status`). Se aparecer `.env`, chave, senha, planilha de clientes ou arquivo acima de 50 MB, pare e pergunte.
3. Salve: `git add -A` e `git commit -m "[resumo em português do que mudou]"`. Mostre em 1 linha o que foi salvo.
4. **Enviar para o GitHub só se o usuário pedir.** Antes, confira o destino com `git remote -v`. **Se apontar para `coffeeassessoria/`, pare**: o repositório da Coffee é só da Coffee e nunca recebe o trabalho do cliente. Ajude o usuário a criar um repositório **privado na conta dele** (ex.: `meu-negocio-coffee`), troque o destino com `git remote set-url origin <o dele>` e só então envie. Se não houver repositório remoto, o mesmo caminho: privado, na conta dele. Nunca use `--force`.
5. Para voltar a uma versão: mostre as últimas 10 com `git log --oneline` e restaure numa pasta ou branch separada, sem apagar o trabalho atual.
