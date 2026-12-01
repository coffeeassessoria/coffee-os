# Guia de instalação do Coffee OS

Passo a passo para instalar o Coffee OS do zero, mesmo sem nunca ter usado programação. Leva cerca de 20 minutos.

> **Importante:** o Coffee OS funciona no **computador** (Windows ou Mac). Ele **não funciona** no app do Claude no celular nem no site claude.ai.

---

## Antes de começar: o que você precisa

| Item | Onde conseguir |
|---|---|
| Computador com Windows 10/11 ou macOS | Use seu próprio computador. |
| Plano pago do Claude: **Pro** (a partir de ~US$ 20/mês), **Max** ou conta de API. **O plano grátis não inclui o Claude Code.** | [claude.ai](https://claude.ai), em Configurações > Plano |
| Conta no GitHub (grátis) | [github.com/signup](https://github.com/signup) |
| Acesso liberado ao Coffee OS | Envie o seu **nome de usuário do GitHub** para a Coffee. Você recebe um convite por e-mail: clique em **Aceitar convite**. |
| Python (só para a biblioteca de sons) | Passo 4 |

O Coffee OS fica num repositório privado. Sem aceitar o convite do GitHub, a instalação dá erro de "repositório não encontrado".

---

## Passo 1: instalar o Claude Code

O Claude Code é o programa onde o Coffee OS roda. Escolha **um** jeito de usar:

- **App do Claude para computador** (mais fácil): baixe em [claude.ai/download](https://claude.ai/download), entre com a sua conta e abra a aba **Code**.
- **Terminal** (o jeito clássico): siga os comandos abaixo.
- **VS Code** (opcional, para quem já usa): instale a extensão "Claude Code" na loja de extensões do VS Code.

### Windows (terminal)

1. Instale o **Git para Windows**: [git-scm.com/download/win](https://git-scm.com/download/win). Clique em "Next" em tudo e deixe as opções padrão.
2. Abra o **PowerShell**: aperte a tecla Windows, digite `PowerShell` e dê Enter.
3. Cole este comando e dê Enter:
   ```powershell
   irm https://claude.ai/install.ps1 | iex
   ```
4. Feche o PowerShell, abra de novo e digite `claude`. Na primeira vez, ele abre o navegador para você entrar com a sua conta do Claude.

### Mac (terminal)

1. Abra o **Terminal**: aperte Cmd + Espaço, digite `Terminal` e dê Enter.
2. Cole este comando e dê Enter:
   ```bash
   curl -fsSL https://claude.ai/install.sh | bash
   ```
3. Feche o Terminal, abra de novo e digite `claude`. Na primeira vez, ele abre o navegador para você entrar com a sua conta do Claude.
4. Se o Mac pedir para instalar as "ferramentas de linha de comando" (necessárias para o git), clique em **Instalar**.

---

## Passo 2: instalar o Coffee OS

Dentro do Claude Code, digite um comando por vez:

```
/plugin marketplace add coffeeassessoria/coffee-os
```

```
/plugin install coffee@coffee-os
```

Como o repositório é privado, na primeira vez o computador pode pedir para você **entrar no GitHub**. Uma janela do navegador abre: entre com a conta que recebeu o convite e autorize. Isso é normal e acontece uma vez só.

Depois de instalar, feche e abra o Claude Code de novo.

---

## Passo 3: ligar o Coffee OS no seu negócio

1. Crie uma pasta com o nome do seu negócio, por exemplo `Documentos\Minha Empresa`.
2. Abra o Claude Code **nessa pasta**:
   - No app: clique em escolher pasta e selecione a pasta.
   - No terminal: digite `cd ` (com espaço), arraste a pasta para a janela, dê Enter e depois digite `claude`.
3. Digite:
   ```
   /coffee:instalar
   ```
4. Responda à entrevista (5 minutos): o que você vende, para quem, como você fala e qual a meta do mês. Se você tem equipe de vendas, responda **sim** na pergunta do módulo comercial.

Pronto. A partir daqui, toda vez que abrir o Claude Code nessa pasta, ele já sabe quem você é. Para começar o dia, digite `/coffee:abrir`.

---

## Passo 4: baixar a biblioteca de efeitos sonoros (opcional)

Os sons são usados nos vídeos motion. São cerca de 130 MB.

1. Confira se você tem o Python:
   - Windows: no PowerShell, digite `py --version`. Se der erro, instale pela **Microsoft Store** (procure "Python 3.12") ou em [python.org/downloads](https://www.python.org/downloads/). No instalador do site, marque **"Add python.exe to PATH"**.
   - Mac: no Terminal, digite `python3 --version`. Se pedir para instalar, aceite.
2. No Claude Code, digite:
   ```
   /coffee:instalar-sfx
   ```
3. Aguarde. Os sons ficam em `Documentos/coffee-os/sfx`, junto com um catálogo.

---

## Deu problema?

| O que aparece | O que fazer |
|---|---|
| "repository not found" / "repositório não encontrado" | Você ainda não aceitou o convite do GitHub, ou entrou com outra conta. Confira o e-mail do convite ou peça um novo à Coffee. |
| "claude não é reconhecido como comando" | Feche e abra o terminal de novo. Se continuar, reinicie o computador. |
| No Windows, erro dizendo que precisa do Git | Instale o Git para Windows (Passo 1) e abra o terminal de novo. |
| Os comandos `/coffee:...` não aparecem | Rode `/plugin` e confira se "coffee" está instalado e ativado. Depois feche e abra o Claude Code. |
| "Não é um negócio Coffee" | Você abriu o Claude Code fora da pasta do negócio. Abra na pasta certa ou rode `/coffee:instalar`. |
| Sons: "abriu uma página" ou falha no download | O limite de downloads do dia foi atingido. Tente de novo mais tarde. Rodar de novo baixa só o que faltou. |
| Sons: Python não encontrado | Instale o Python (Passo 4) e rode `/coffee:instalar-sfx` de novo. |
| Pediu senha, token ou chave de API | **Nunca** digite senhas na conversa. O Coffee OS nunca pede isso. Logins são feitos só nas janelas oficiais do navegador. |

## Atualizar o Coffee OS

No Claude Code, digite `/plugin`, vá em **Marketplaces**, escolha `coffee-os` e atualize. Depois feche e abra o Claude Code.

## Suporte

Fale com a Coffee Assessoria e diga em qual passo parou e o que apareceu na tela (um print ajuda muito).
