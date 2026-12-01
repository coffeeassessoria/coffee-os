---
name: landing-page
description: >
  Cria sites e landing pages do negócio ou de clientes, do briefing à publicação conferida na Hostinger:
  página de vendas, captura, institucional, obrigado, orçamento, checkout e área de membros. Use quando o
  usuário disser "faz o site", "landing page", "LP", "página de vendas", "site do cliente", "muda o preço no
  site", "põe um formulário", "sobe no servidor" ou rodar /coffee:landing-page.
---

# /coffee:landing-page

Siga o Padrão Coffee, `padrao/QUALIDADE.md` e a marca (`identidade/marca.md` ou `clientes/<nome>/marca.md`).

Três princípios:
1. **A página nasce visível.** Animação nunca pode deixar conteúdo escondido se o JavaScript falhar.
2. **Número tem uma fonte só.** Preço, parcela e datas vêm de um arquivo de dados; a página mostra e o servidor cobra do mesmo lugar.
3. **Pronto é medido e olhado.** Abrir no navegador e medir em vários tamanhos, não só "o arquivo existe".

## 1. Briefing (numa mensagem só)
1. Oferta: o que a pessoa leva, em itens contáveis.
2. Preço e condição: à vista, parcelas, quem paga os juros. Preço "de" só se foi cobrado de verdade (preço riscado inventado é propaganda enganosa).
3. Canal: WhatsApp com mensagem pronta, checkout, formulário ou direct. Só contato que existe.
4. Prova: vídeos, fotos reais, logos de clientes. Sem prova real, a seção sai inteira.
5. Botão: um verbo e um destino.
6. Entrega (se pago): área de membros, arquivo, link, evento.
7. Onde mora: domínio, pasta, o que já está no ar.
8. Coleta dados pessoais? Então página de privacidade (LGPD) com razão social e CNPJ confirmados.
9. O anúncio: o que ele promete, a página diz igual.

## 2. Stack (padrão Coffee, Hostinger)
| Pedido | Como |
|---|---|
| site ou página com contato por WhatsApp | HTML + CSS + JS puros, sem build; textos e preços num `dados.js` comentado que o cliente edita |
| formulário de orçamento ou captura | página estática + um PHP que grava em SQLite e avisa por e-mail |
| venda com pagamento, área logada, arquivo pago | PHP + SQLite na Hostinger, com o gateway do cliente (Stripe, Mercado Pago ou outro) |
| página nova num site que já vende | só arquivos novos com nome próprio; nada do que está no ar é substituído |

Antes de mexer em código que já está no ar, confira a versão do servidor, não o backup.

## 3. Estrutura que converte
1. **Topo**: título de até 3 linhas, subtítulo de até 2, 3 benefícios ou números reais, **um** botão pela condição mais leve e uma linha de apoio (ex.: "ou à vista no Pix"). Sem ocupar a tela inteira só com o topo.
2. Problema: uma frase.
3. Como funciona: 3 passos numerados.
4. Prova: trabalho real; muitas peças viram abas por categoria.
5. Para quem é: 3 argumentos. Sem promessa de renda.
6. Oferta: preço, parcela sempre com o total, garantia com prazo e condição claros.
7. Dúvidas: perguntas que abrem sem JavaScript (inclui reembolso de 7 dias).
8. Rodapé: "já comprei / entrar", Termos, Privacidade.
9. No celular, barra fixa com preço e botão quando o botão do topo sair da tela.

Uma cor de destaque por bloco. **Nunca escassez inventada** (contador falso, "últimas vagas" sem prova).

## 4. Design e movimento
- Revelar ao rolar só depois que o JS confirmar que pode animar, com uma rede de segurança que mostra tudo após alguns segundos.
- Confira a cor do texto contra o fundo em todo botão (texto da mesma cor do botão já ficou invisível no ar).
- Meça o layout com a animação desligada.
- Nomes de arquivo sem acento e sem espaço. Ao trocar CSS ou JS, mude o `?v=` para furar o cache.

## 5. Dinheiro e acesso (regras duras)
- O navegador nunca manda preço: manda produto, forma de pagamento e dados do comprador; o servidor calcula pelo catálogo. Cupom é só o código, conferido no servidor.
- Nada é liberado sem o gateway confirmar o pagamento, com valor pago igual ou maior que o do pedido, e cada pedido processado uma vez só. A página de obrigado confere como o webhook.
- Telefone de fora do Brasil: o servidor guarda no formato internacional (+código do país).
- Nenhum script de terceiro (pixel, chat) na página do botão de pagar; pixel desligado no teste local.
- Senha só como hash. Arquivo pago fora da pasta pública, servido só com sessão. Pasta do Drive "qualquer pessoa com o link" é pública.
- **Chaves (gateway, e-mail) só no servidor**, num arquivo acima da pasta pública. Nunca no projeto, no Git ou no chat: o usuário cola sozinho no painel da Hostinger.
- Nenhum teste cria cobrança real. Pagamento de verdade é ação do dono, uma vez, com preço de teste.

## 6. Conferir e publicar
- Sirva a pasta localmente e meça com Playwright em vários tamanhos (320 a 1600 de largura): nada de rolagem lateral, botão inteiro na primeira tela, texto não cortado, alvos de toque de 44 px ou mais. Tire prints e **olhe**.
- Procure placeholders esquecidos (`[[`), links quebrados e dados inventados.
- **Publicar é do dono**, com o "pode": mostre a lista de arquivos que vão subir, faça cópia do que está no ar, suba (por SSH ou pelo gerenciador de arquivos da Hostinger), nunca apague nada, e confira o site inteiro antes e depois. Se algo quebrar, desfaça antes de seguir.
- Se não puder publicar daqui, entregue um pacote `.zip` com o passo a passo para o usuário subir em 1 minuto.
- Feche com `/coffee:entregar`.

## O que dá errado em silêncio
Página em branco (conteúdo escondido esperando JS) · botão invisível (cor sobre cor) · CSS velho (cache) · arquivo com acento que não aparece · página velha no ar (a subida nunca aconteceu) · horário errado nas vendas (servidor em UTC: converta só ao mostrar) · imagem de compartilhamento com preço velho (preço escrito dentro da imagem).

## Ferramentas Coffee
- Modelo para começar: copie `${CLAUDE_PLUGIN_ROOT}/ferramentas/site/modelo/` (index, estilo, app.js à prova de falha, orcamento.php com SQLite, obrigado, privacidade). O que não usar, apague.
- `node ferramentas/site/mede_lp.mjs http://127.0.0.1:8791/index.html --prints prints/` mede em 10 tamanhos.
- `python ferramentas/site/previa_unica.py pasta/ previa.html` gera a prévia num HTML só e lista o que faltou trocar.
