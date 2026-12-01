---
name: mapear-rotinas
description: >
  Descobre as tarefas repetitivas do dono e da equipe e transforma as que valem a pena em skills
  personalizadas do Coffee OS. Use quando o usuário disser "o que dá para automatizar", "faço isso toda semana",
  "cria uma skill para mim" ou rodar /coffee:mapear-rotinas.
---

# /coffee:mapear-rotinas

Siga o Padrão Coffee.

## 1. Entrevista (uma pergunta por vez)
1. O que você faz todo dia que é sempre igual?
2. E toda semana? E todo mês (fechamento, relatório, cobrança)?
3. Qual dessas tarefas você mais detesta ou mais atrasa?
4. Para cada tarefa citada: de onde vêm os dados, quanto tempo leva e o que sai no final.

## 2. Priorizar
Tabela: tarefa | frequência | tempo por vez | horas por mês | dá para o Claude fazer? (sim, em parte, não). Ordene por horas por mês. Diga com honestidade o que não dá (ex.: postar direto no Instagram sem a ferramenta da rede).
Antes de criar algo novo, confira se uma skill do Coffee OS já resolve (`/coffee:ajuda`).

## 3. Criar as skills (até 3 por vez, com ok)
Para cada uma, crie `.claude/skills/[nome]/SKILL.md` **na pasta do negócio** (não no plugin), com:
- `name` em minúsculas com hífen e `description` dizendo o que faz e as frases que o dono usa para pedir.
- Passos numerados, de onde ler os dados, formato da entrega e onde salvar (`entregas/`).
- Pontos de confirmação antes de enviar, gastar ou apagar qualquer coisa.
Teste cada skill uma vez com um caso real do usuário e ajuste.

## 4. Fechar
Liste as skills criadas com o comando para chamar cada uma e quanto tempo por mês devem economizar (estimativa).
