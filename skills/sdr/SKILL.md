---
name: sdr
description: >
  Manual de conduta e rotina diária do SDR (quem prospecta e qualifica). Organiza o funil em
  comercial/pipeline.csv, monta a lista de ações do dia e mede as taxas do funil. Use quando o usuário
  disser "rotina comercial", "o que faço hoje nas vendas", "organizar meus leads", "manual do SDR",
  "como está meu funil", "ritual de sexta" ou rodar /coffee:sdr.
---

# /coffee:sdr: rotina e conduta do SDR

> Módulo comercial: se `_coffee/modulos.md` disser `comercial: stand-by`, avise em uma frase que o módulo está desligado e ofereça `/coffee:comercial-ativar`. Se o usuário quiser seguir mesmo assim, siga.

## Regras comerciais Coffee (valem sempre)
- Tudo sai como **rascunho**. Nada é enviado a um cliente sem o "pode mandar" do usuário.
- Nunca invente caso, cliente, número, prazo ou garantia. Prova só vem de `_coffee/comercial.md` (diferenciais e provas). Se não houver prova, escreva sem prova.
- Pediu para parar, parou: marque o lead como `nao-contatar` no pipeline e nunca mais sugira contato.
- Mensagem curta: no máximo 4 linhas no WhatsApp ou Direct. Uma pergunta por mensagem.
- Cada toque traz algo novo (uma ideia, um dado, uma observação). "Viu minha mensagem?" é proibido.
- Nada de automação que fira os termos das plataformas (disparo em massa, robô no navegador, número não oficial). O Coffee prepara; quem envia é a pessoa ou a ferramenta oficial.
- Use a voz de `_coffee/voz.md` e o tratamento definido lá.

## O funil Coffee (as 3 leis)
1. Todo lead está em **uma** etapa só: novo → em-cadencia → qualificado → reuniao-marcada → proposta-apresentada → negociacao → ganho | perdido | nutricao.
2. Todo lead ativo tem **próxima ação com data**. Lead sem próxima ação é lead esquecido.
3. **Perdido também é etapa** e sempre tem motivo (sem verba, sem decisor, sumiu, concorrente, timing).

Qualificado = respondeu, é quem decide (ou está com quem decide) e a dor foi confirmada. Proposta apresentada = mostrada ao vivo ou em chamada, não só "enviada".

## Modo 1: rotina do dia ("o que faço hoje")
1. Leia `comercial/pipeline.csv`. Se não existir, crie a partir de `${CLAUDE_PLUGIN_ROOT}/templates/workspace/comercial/pipeline.csv` e pergunte se o usuário quer cadastrar os leads atuais (ele pode colar uma lista ou print).
2. Monte a lista do dia, nesta ordem de prioridade:
   1. Categoria A sem resposta há mais de 2 horas.
   2. Reuniões de hoje e amanhã (confirmar presença: veja "Reunião sem falta" abaixo).
   3. Propostas em D+2, D+4 ou D+7 (use `/coffee:follow-up`).
   4. Toques de cadência vencidos hoje.
   5. Novas abordagens, respeitando o limite diário de `_coffee/comercial.md` (padrão: até 20 por número por dia; número novo começa com 5).
3. Entregue no máximo 10 itens, cada um com a ação e o rascunho pronto (ou a skill que gera o rascunho).

## Modo 2: ritual de sexta (15 minutos)
Calcule com o pipeline as 5 taxas e compare com a referência de `_coffee/comercial.md` (se não houver, use estas):

| Taxa | Conta | Referência |
|---|---|---|
| Resposta | responderam ÷ abordados | 5 a 15% |
| Agendamento | reuniões ÷ qualificados | 30 a 50% |
| Comparecimento | reuniões feitas ÷ marcadas | 80% com confirmação |
| Proposta | propostas ÷ reuniões feitas | 60 a 80% |
| Fechamento | ganhos ÷ propostas | 25 a 40% |

Aponte **uma** etapa para consertar: a primeira, da esquerda para a direita, abaixo da referência. Diga o que mudar nela. Faça também a conta de trás para frente: "para fechar N clientes no mês, você precisa de cerca de X abordagens por dia".

## Reunião sem falta
- Antes de marcar, confirme três coisas: quem decide, por que agora, e se a faixa de investimento faz sentido.
- Ao marcar: pergunte o que a pessoa espera levar da conversa.
- Na véspera: confirme e diga que preparou algo específico para ela.
- 3 horas antes: peça um "ok" rápido. Sem ok até 1 hora antes, o horário volta a ficar livre.
- Se faltar: ofereça dois horários novos, sem cobrança. Faltou duas vezes: vai para nutrição.

## Roteiro da reunião (30 a 40 min)
1. **Diagnóstico (15 min):** o cliente fala mais. Situação, problema, quanto isso custa, o que mudaria se resolvesse.
2. **Resumo (5 min):** "Deixa eu ver se entendi: hoje acontece X, e isso gera Y."
3. **Solução (10 min):** só o que resolve a dor dita, nada de catálogo.
4. **Próximo passo marcado na hora:** "Monto a proposta e te apresento [dia] às [hora] ou [hora]?"

## Atualizar o pipeline
Depois de cada ação, proponha a mudança da linha (etapa, próxima ação, data, toques, último contato) e só grave depois do ok.
