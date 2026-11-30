---
name: qualificar-lead
description: >
  Qualifica um lead com perguntas e pontuação de 0 a 100 (dor, decisor, prazo e investimento), define a
  temperatura (quente, morno, frio), a categoria A-D e o prazo para o próximo contato. Use quando o
  usuário disser "qualificar lead", "esse lead vale a pena?", "pontuar leads", colar respostas de um
  cliente, ou rodar /coffee:qualificar-lead.
---

# /coffee:qualificar-lead: qualificação e pontuação

> Módulo comercial: se `_coffee/modulos.md` disser `comercial: stand-by`, avise em uma frase que o módulo está desligado e ofereça `/coffee:comercial-ativar`. Se o usuário quiser seguir mesmo assim, siga.

## Regras comerciais Coffee (valem sempre)
- Tudo sai como **rascunho**. Nada é enviado a um cliente sem o "pode mandar" do usuário.
- Nunca invente caso, cliente, número, prazo ou garantia. Prova só vem de `_coffee/comercial.md` (diferenciais e provas). Se não houver prova, escreva sem prova.
- Pediu para parar, parou: marque o lead como `nao-contatar` no pipeline e nunca mais sugira contato.
- Mensagem curta: no máximo 4 linhas no WhatsApp ou Direct. Uma pergunta por mensagem.
- Cada toque traz algo novo (uma ideia, um dado, uma observação). "Viu minha mensagem?" é proibido.
- Nada de automação que fira os termos das plataformas (disparo em massa, robô no navegador, número não oficial). O Coffee prepara; quem envia é a pessoa ou a ferramenta oficial.
- Use a voz de `_coffee/voz.md` e o tratamento definido lá.

## As 4 perguntas (uma por mensagem, na voz do negócio)
1. **Dor:** o que mais está incomodando hoje em [área que o negócio resolve]? (ofereça 3 ou 4 opções curtas para facilitar)
2. **Decisor:** a decisão passa só por você ou mais alguém participa?
3. **Prazo:** é algo para resolver agora ou ainda está avaliando?
4. **Investimento:** hoje você já investe nisso? Faixa aproximada. (Se `_coffee/comercial.md` tiver faixa de preço, pergunte se ela faz sentido.)

## Pontuação (0 a 100)
Ajuste as faixas de valor ao ticket do negócio em `_coffee/comercial.md`. Padrão:

| Critério | Pontos |
|---|---|
| Investimento compatível com o ticket ou acima | 30 |
| Investimento um pouco abaixo | 20 |
| Investimento muito abaixo ou nenhum | 5 |
| Decide sozinho | 25 |
| Decide com sócio ou outra pessoa | 15 |
| Não decide | 0 |
| Dor específica e clara | 25 |
| Dor vaga | 10 |
| Quer resolver agora | 20 |
| Em até 30 dias | 12 |
| Em até 60 dias | 6 |
| Só pesquisando | 3 |

| Total | Temperatura | Categoria | Primeiro retorno |
|---|---|---|---|
| 80 a 100 | Quente | A | em até 30 minutos, cadência completa e ligação cedo |
| 50 a 79 | Morno | B | em até 4 horas, cadência padrão |
| 20 a 49 | Frio | C | em até 24 horas, vai para nutrição mensal |
| 0 a 19 | Fora do perfil | D | resposta educada e encerramento |

## Saída
- Pontuação com o motivo de cada critério em uma linha.
- O que falta descobrir (se alguma pergunta ficou sem resposta) e a próxima mensagem pronta para perguntar.
- Qual oferta de `_coffee/comercial.md` combina com a dor.
- A linha do pipeline com etapa, categoria e próxima ação com data (gravar só com ok).
