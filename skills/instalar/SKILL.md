---
name: instalar
description: >
  Liga o Coffee OS na pasta do negócio: cria a estrutura (_coffee/, identidade/, clientes/,
  entregas/, entradas/) e faz uma entrevista curta para preencher a memória do negócio, a voz,
  o foco, o processo comercial e a identidade visual. Use quando o usuário disser "instalar o
  Coffee", "primeiro setup", "liga o Coffee aqui" ou rodar /coffee:instalar.
---

# /coffee:instalar: ligar o Coffee OS no negócio

Primeiro contato do cliente com o produto. Tem de ser rápido, sem termo técnico e sem falhar. Trate como uma conversa de diagnóstico comercial, não como formulário.

Os modelos ficam em `${CLAUDE_PLUGIN_ROOT}/templates/workspace/`.

## 1. Conferir a pasta
- Se já existir `_coffee/`, diga que o Coffee já está ligado aqui e pergunte se o usuário quer revisar a memória. Se sim, pule para o passo 3 só com os arquivos que ele quiser mudar.
- Se a pasta parecer um projeto de programação (tem `package.json`, `src/`, muitos arquivos de código), pergunte antes: "Esta pasta parece um projeto de código. Quer ligar o Coffee aqui mesmo ou prefere uma pasta só para o negócio?"

## 2. Criar a estrutura (sem sobrescrever nada)
Mac / Linux:
```bash
cp -Rn "${CLAUDE_PLUGIN_ROOT}/templates/workspace/." .
```
Windows (PowerShell):
```powershell
robocopy "${CLAUDE_PLUGIN_ROOT}\templates\workspace" . /E /XC /XN /XO
```
Se o comando falhar, crie as pastas e copie os arquivos um a um. Não mostre o erro técnico; siga.

## 3. Entrevista (uma pergunta por vez)
Faça as perguntas em blocos, esperando cada resposta. Se o usuário não souber, anote "a definir" e siga.

**Negócio** → `_coffee/negocio.md`
1. Qual o nome do negócio e o que você vende?
2. Quem é o cliente ideal? (tipo de pessoa ou empresa, região)
3. Por onde as vendas acontecem hoje? (WhatsApp, Instagram, site, indicação...)

**Voz** → `_coffee/voz.md`
4. Como você fala com seus clientes? Me mande, se puder, uma mensagem real que você já enviou.
5. Tem algo que você nunca escreveria?

**Foco** → `_coffee/foco.md`
6. Qual a meta principal agora e até quando?
7. O que mais trava as vendas hoje?

**Comercial** → `_coffee/comercial.md`
8. Qual a oferta principal e a faixa de preço?
9. Quais objeções você mais escuta?
10. Depois que você manda uma proposta e o cliente some, o que você faz hoje?

**Módulo comercial** → `_coffee/modulos.md`
- Pergunte: "Sua empresa tem alguém cuidando de vendas (você mesmo, um vendedor ou um SDR)?"
- Se sim: grave `comercial: ativo` e faça as perguntas 8 a 10. Se não: grave `comercial: stand-by`, pule as perguntas 8 a 10 e diga que dá para ligar depois com `/coffee:comercial-ativar`.

**Identidade** → `identidade/marca.md`
11. Quais as cores e fontes da marca? Tem logo? (se tiver, peça para colocar em `identidade/`)

Se o usuário mandar uma mensagem real no passo 4, extraia dela o tom e as expressões.

## 4. Gravar e fechar
- Preencha cada arquivo substituindo os campos vazios. Não apague os títulos.
- Termine com uma mensagem curta:

```
Coffee OS ligado para [Nome do negócio].
Foco: [meta em uma frase]

Experimente agora (fale do seu jeito, o Guia monta o comando):
• "quero um post para hoje"
• "quero planejar o mês"
• "quero vender o combo da semana"
Travou? Digite /ajuda para ver os 8 comandos.
```
- Grave também o perfil do Guia (o que vende, para quem, meta do mês) com
  `node --no-warnings "${CLAUDE_PLUGIN_ROOT}/scripts/coffee-db.mjs" perfil-salvar <vende|publico|meta_mes> "<resposta>"`,
  usando as respostas 1, 2 e 6. Assim o /coffee:abrir não repete as perguntas.
- Avise que a memória entra sozinha a partir da próxima conversa nesta pasta.
