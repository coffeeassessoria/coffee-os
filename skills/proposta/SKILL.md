---
name: proposta
description: >
  Monta a proposta comercial em 3 opções (completa, recomendada e essencial), com preço calculado,
  condições que protegem o negócio, mensagem de envio e o fechamento depois do sim. Use quando o
  usuário disser "fazer proposta", "orçamento para o cliente", "quanto cobrar", "precificar",
  "proposta em 3 níveis", ou rodar /coffee:proposta.
---

# /coffee:proposta: proposta que fecha

> Módulo comercial: se `_coffee/modulos.md` disser `comercial: stand-by`, avise em uma frase que o módulo está desligado e ofereça `/coffee:comercial-ativar`. Se o usuário quiser seguir mesmo assim, siga.

## Regras comerciais Coffee (valem sempre)
- Tudo sai como **rascunho**. Nada é enviado a um cliente sem o "pode mandar" do usuário.
- Nunca invente caso, cliente, número, prazo ou garantia. Prova só vem de `_coffee/comercial.md` (diferenciais e provas). Se não houver prova, escreva sem prova.
- Pediu para parar, parou: marque o lead como `nao-contatar` no pipeline e nunca mais sugira contato.
- Mensagem curta: no máximo 4 linhas no WhatsApp ou Direct. Uma pergunta por mensagem.
- Cada toque traz algo novo (uma ideia, um dado, uma observação). "Viu minha mensagem?" é proibido.
- Nada de automação que fira os termos das plataformas (disparo em massa, robô no navegador, número não oficial). O Coffee prepara; quem envia é a pessoa ou a ferramenta oficial.
- Use a voz de `_coffee/voz.md` e o tratamento definido lá.

## 1. Juntar o que precisa (pergunte só o que faltar)
Cliente e nicho, a dor dita na reunião (com as palavras dele), quanto essa dor custa por mês (se ele disse), o que será entregue, prazo e o preço que o usuário costuma cobrar.

## 2. As 3 opções
Nomeie cada opção pelo **resultado**, não pelo item ("Agenda sempre cheia", não "Pacote Ouro").
- **Recomendada (o meio):** resolve a dor dita. É a que a maioria escolhe. Defina o preço por três réguas e mostre a conta: custo (o mínimo), mercado (a faixa normal) e valor (até um quinto do que a dor custa por ano).
- **Completa (o topo):** de 2 a 2,5 vezes o meio, com tudo que acelera o resultado.
- **Essencial (o piso):** de 50 a 60% do meio, com ausências que fazem falta (sem acompanhamento, sem ajustes, etc.).
Apresente na ordem: completa, recomendada, essencial.

## 3. Condições que protegem o negócio (sugira, o usuário decide)
Metade para começar e metade na entrega; validade de 7 dias; número de rodadas de ajuste; o que **não** está incluído; o que acontece com pedido fora do escopo (orçado à parte); entrega final só com pagamento concluído.

## 4. Entregas
- A proposta em `clientes/<cliente>/proposta-<data>.md` (e, se o usuário quiser, em página ou slide na identidade de `identidade/marca.md`).
- A mensagem de envio (até 6 linhas) que convida para **apresentar ao vivo**, não só "segue o PDF".
- A cadência D+2, D+4, D+7 já agendada no pipeline (`/coffee:follow-up`).

## 5. Depois do sim
- Mensagem de fechamento com o link ou dados de pagamento que o usuário informar (nunca invente chave Pix ou link).
- Kickoff em até 48 horas: o que será feito, o que não está incluído, canal único de comunicação, data do primeiro check-in.
- No pico de satisfação (primeiro resultado), sugira o pedido de indicação: lead indicado entra como categoria A.
