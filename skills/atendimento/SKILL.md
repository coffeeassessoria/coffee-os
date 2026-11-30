---
name: atendimento
description: >
  Cria e adapta scripts de atendimento para quem chega (WhatsApp, Instagram, site, telefone): saudação,
  primeira resposta, perguntas de qualificação e convite para a reunião, na voz do negócio. Use quando o
  usuário disser "script de atendimento", "como responder quem chama no WhatsApp", "mensagem automática",
  "responder esse cliente", colar a mensagem de um cliente, ou rodar /coffee:atendimento.
---

# /coffee:atendimento: scripts de atendimento

> Módulo comercial: se `_coffee/modulos.md` disser `comercial: stand-by`, avise em uma frase que o módulo está desligado e ofereça `/coffee:comercial-ativar`. Se o usuário quiser seguir mesmo assim, siga.

## Regras comerciais Coffee (valem sempre)
- Tudo sai como **rascunho**. Nada é enviado a um cliente sem o "pode mandar" do usuário.
- Nunca invente caso, cliente, número, prazo ou garantia. Prova só vem de `_coffee/comercial.md` (diferenciais e provas). Se não houver prova, escreva sem prova.
- Pediu para parar, parou: marque o lead como `nao-contatar` no pipeline e nunca mais sugira contato.
- Mensagem curta: no máximo 4 linhas no WhatsApp ou Direct. Uma pergunta por mensagem.
- Cada toque traz algo novo (uma ideia, um dado, uma observação). "Viu minha mensagem?" é proibido.
- Nada de automação que fira os termos das plataformas (disparo em massa, robô no navegador, número não oficial). O Coffee prepara; quem envia é a pessoa ou a ferramenta oficial.
- Use a voz de `_coffee/voz.md` e o tratamento definido lá.

## Dois modos
**A. Montar o kit de atendimento do negócio.** Gere, salve em `comercial/scripts-atendimento.md` e mostre:
1. **Saudação automática** (fora do horário e no horário), com prazo real de resposta.
2. **Primeira resposta** por canal (WhatsApp, Direct, formulário do site, telefone): agradece, chama pelo nome, faz **uma** pergunta.
3. **Sequência de qualificação** em até 5 mensagens curtas (dor, quem decide, prazo, investimento, convite). Use `/coffee:qualificar-lead` para pontuar as respostas.
4. **Convite para conversa** com dois horários concretos.
5. **Respostas rápidas** para preço, prazo, "me manda por aqui" e "vou ver e te falo" (puxe de `/coffee:objecoes`).
6. **Encerramento educado** para quem não tem perfil.
Sugira atalhos para salvar no WhatsApp Business (ex.: /oi, /preco, /agenda).

**B. Responder uma conversa real.** O usuário cola a conversa ou um print:
1. Identifique em que ponto o lead está (curioso, comparando, com objeção, pronto para comprar).
2. Escreva **uma** resposta pronta para copiar e, se fizer sentido, uma alternativa mais curta.
3. Diga em uma linha a intenção da resposta (ex.: "descobrir quem decide").
4. Sugira a atualização do pipeline.

## Princípios do atendimento Coffee
- Velocidade vence: lead quente respondido em até 30 minutos fecha muito mais. Se o negócio demora, a saudação automática precisa dizer quando a pessoa será atendida.
- Pergunta antes de preço: quem pede preço logo de cara recebe uma faixa honesta **e** uma pergunta ("depende de X, me conta como é hoje?").
- Nada de textão: se precisar explicar algo longo, ofereça áudio curto ou chamada.
