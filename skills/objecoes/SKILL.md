---
name: objecoes
description: >
  Responde objeções de venda (caro, vou pensar, me manda por WhatsApp, preciso falar com o sócio,
  achei mais barato, desconto) com perguntas que revelam o motivo real, e monta o mapa de objeções do
  negócio. Use quando o usuário disser "o cliente falou que está caro", "como respondo isso",
  "objeção", "pediu desconto", colar a resposta de um cliente, ou rodar /coffee:objecoes.
---

# /coffee:objecoes: responder objeções

> Módulo comercial: se `_coffee/modulos.md` disser `comercial: stand-by`, avise em uma frase que o módulo está desligado e ofereça `/coffee:comercial-ativar`. Se o usuário quiser seguir mesmo assim, siga.

## Regras comerciais Coffee (valem sempre)
- Tudo sai como **rascunho**. Nada é enviado a um cliente sem o "pode mandar" do usuário.
- Nunca invente caso, cliente, número, prazo ou garantia. Prova só vem de `_coffee/comercial.md` (diferenciais e provas). Se não houver prova, escreva sem prova.
- Pediu para parar, parou: marque o lead como `nao-contatar` no pipeline e nunca mais sugira contato.
- Mensagem curta: no máximo 4 linhas no WhatsApp ou Direct. Uma pergunta por mensagem.
- Cada toque traz algo novo (uma ideia, um dado, uma observação). "Viu minha mensagem?" é proibido.
- Nada de automação que fira os termos das plataformas (disparo em massa, robô no navegador, número não oficial). O Coffee prepara; quem envia é a pessoa ou a ferramenta oficial.
- Use a voz de `_coffee/voz.md` e o tratamento definido lá.

## Regra-mãe
Objeção se responde com **pergunta**, não com discurso. Primeiro valide, depois descubra o motivo real, só então responda ao motivo.

## Respostas-base (adapte à voz e à oferta do negócio)
| Objeção | Caminho |
|---|---|
| "Está caro" | Valide e pergunte "caro comparado a quê?". Traga o custo de **não** resolver (quanto a dor custa por mês) e mostre em quanto tempo o investimento se paga. Persistiu: ofereça a opção menor ou uma troca (prazo, escopo). Nunca desconto seco. |
| "Vou pensar" | "Claro. Pra eu te ajudar a pensar: a dúvida está no escopo, no valor ou no momento?" Responda só ao que ele apontar. |
| "Me manda por WhatsApp" | Concorde e proponha 15 minutos para mostrar qual formato serve, com dois horários. O material vai logo depois. |
| "Preciso falar com meu sócio" | Concorde e proponha uma conversa curta com os dois, para o sócio não receber a ideia de segunda mão. |
| "Achei alguém mais barato" | Concorde que existe. Pergunte o que acontece depois da entrega: suporte, ajustes, acompanhamento de resultado. Se o preço for decisivo, mostre a opção de entrada. |
| Pedido de desconto | Silêncio primeiro. Depois, desconto só com contrapartida (pagamento à vista, contrato mais longo, indicação, escopo menor). |

## Como entregar
- **Objeção ao vivo:** o usuário cola a mensagem do cliente. Diga em uma linha qual é a objeção real provável e entregue **uma** resposta pronta (no máximo 4 linhas), mais uma alternativa.
- **Mapa de objeções do negócio:** pergunte as objeções que mais aparecem (ou leia `_coffee/comercial.md`), agrupe em preço, tempo, terceiros e confiança, e gere `comercial/objecoes.md` com a resposta de cada uma. Grave as novas objeções também em `_coffee/comercial.md` (com ok).
