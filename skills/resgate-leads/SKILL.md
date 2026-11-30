---
name: resgate-leads
description: >
  Reativa leads parados ou perdidos e mantém a nutrição mensal de quem ainda não está pronto. Faz a
  "missão de resgate" (lista, mensagem e prioridade) e o calendário de nutrição. Use quando o usuário
  disser "resgatar leads", "reativar clientes antigos", "leads parados", "lista fria", "nutrição",
  "campanha de reativação", ou rodar /coffee:resgate-leads.
---

# /coffee:resgate-leads: resgate e nutrição

> Módulo comercial: se `_coffee/modulos.md` disser `comercial: stand-by`, avise em uma frase que o módulo está desligado e ofereça `/coffee:comercial-ativar`. Se o usuário quiser seguir mesmo assim, siga.

## Regras comerciais Coffee (valem sempre)
- Tudo sai como **rascunho**. Nada é enviado a um cliente sem o "pode mandar" do usuário.
- Nunca invente caso, cliente, número, prazo ou garantia. Prova só vem de `_coffee/comercial.md` (diferenciais e provas). Se não houver prova, escreva sem prova.
- Pediu para parar, parou: marque o lead como `nao-contatar` no pipeline e nunca mais sugira contato.
- Mensagem curta: no máximo 4 linhas no WhatsApp ou Direct. Uma pergunta por mensagem.
- Cada toque traz algo novo (uma ideia, um dado, uma observação). "Viu minha mensagem?" é proibido.
- Nada de automação que fira os termos das plataformas (disparo em massa, robô no navegador, número não oficial). O Coffee prepara; quem envia é a pessoa ou a ferramenta oficial.
- Use a voz de `_coffee/voz.md` e o tratamento definido lá.

## 1. Separar a lista
Do pipeline (ou da lista que o usuário colar), selecione:
- **Resgate:** etapa `perdido` com motivo diferente de "sem perfil", ou sem contato há mais tempo que o prazo de resgate de `_coffee/comercial.md` (padrão 30 dias).
- **Nutrição:** etapa `nutricao`.
- **Fora:** `nao-contatar` nunca entra.
Ordene por: categoria, valor estimado e há quanto tempo parou (quem parou há menos tempo responde mais).

## 2. Missão de resgate (48 horas)
Uma mensagem por pessoa, curta e honesta:
- Retoma o assunto pelo nome da dor, assume a culpa pelo silêncio ("o assunto morreu por aqui, culpa minha"), traz **uma novidade real** (serviço novo, condição, caso, ideia) e pede só uma confirmação simples, deixando claro que pode encerrar.
- Gere a lista com a mensagem pronta para cada lead. Expectativa honesta: de 5 a 15% respondem.
- Quem responder: volta para `em-cadencia` ou `qualificado`. Quem pedir para parar: `nao-contatar`.

## 3. Nutrição mensal (até 6 meses, sem pedir nada)
Um toque de valor por mês, alternando os tipos:
1. Um caso recente do nicho dele (só se for real).
2. Um dado do setor com a fonte.
3. Um alerta de época ("nessa época costuma apertar X; quer que eu olhe seu Y?").
4. Um conteúdo curto que resolve algo que ele comentou.
5. Uma novidade do que o negócio entrega, ligada à dor dele.
6. A cada 2 ou 3 meses: lembrar, sem pressa, que a conversa continua de pé.
Monte o calendário do mês com quem recebe o quê e os rascunhos prontos.
