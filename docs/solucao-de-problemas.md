# Solução de problemas

| O que aconteceu | O que fazer |
|---|---|
| O instalador disse que não achou o `claude` | Instale o Claude Code e rode de novo o comando do e-mail. Ou, dentro do Claude Code, use as duas linhas que o instalador mostrou (`/plugin marketplace add ...` e `/plugin install coffee@coffee-os`). |
| `/coffee:...` não aparece | Feche e abra o Claude Code. Depois digite `/plugin` e confira se `coffee@coffee-os` está ativado. |
| Chave recusada | Confira se copiou a chave inteira do e-mail. Cada chave vale para até 2 computadores. Se continuar, responda o e-mail de compra. |
| Erro com `node:sqlite` ou o Guia não guarda o perfil | Atualize o Node.js para 22.13 ou mais novo. |
| Os efeitos sonoros não baixaram | O kit funciona sem eles. Rode `/coffee:instalar-sfx` depois. No Windows ele usa `py`, no Mac `python3`. |
| O Claude não usa a minha marca | Confira se a pasta aberta é a do negócio (tem `_coffee/`). Se não tiver, rode `/coffee:instalar`. Para mudar algo, `/coffee:atualizar`. |
| Quero atualizar o Coffee OS | Rode o mesmo comando do e-mail de compra. Ele baixa a versão nova. |
| Uso o Codex | Copie o `AGENTS.md` do Coffee OS para a pasta do negócio. |
