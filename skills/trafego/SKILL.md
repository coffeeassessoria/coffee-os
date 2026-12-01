---
name: trafego
description: >
  Gestão de tráfego pago no Meta Ads (Facebook e Instagram) e no Google Ads: checagem antes de subir,
  nomes e UTMs padronizados, estrutura de campanha, públicos e rotina de otimização. Use quando o usuário
  disser "subir campanha", "otimizar anúncio", "gestão de tráfego", "Google Ads", "Meta Ads", "por que o
  anúncio caiu" ou rodar /coffee:trafego. Para o criativo use /coffee:campanha-ads; para o relatório,
  /coffee:relatorio-ads.
---

# /coffee:trafego

Siga o Padrão Coffee e `padrao/QUALIDADE.md`. **Gastar dinheiro é decisão do usuário**: nada de criar, ativar, mudar verba ou pausar campanha sem o "pode" dele. Se a ação for no gerenciador e você não puder fazer daqui, entregue o passo a passo com os campos preenchidos.

## 1. Antes de criar (pergunte o que faltar, numa mensagem)
1. Objetivo: venda, lead, WhatsApp, ligação, visita ao perfil, visualização de vídeo.
2. Verba mensal e custo por lead ou por venda que o negócio aguenta (CPL ou CPA alvo).
3. Página de destino abrindo rápido no celular (menos de 2,5 s) e dizendo o mesmo que o anúncio.
4. Medição testada:
   - **Meta**: Pixel + API de Conversões, evento conferido no "Testar eventos", domínio verificado.
   - **Google**: GA4 + Tag Manager, conversão importada e testada.
5. Meta: pelo menos 3 criativos por conjunto (1 vídeo, 1 carrossel, 1 estático). Página e Instagram sem restrição.
6. Conta de anúncio do negócio (Business Manager), nunca a conta pessoal de alguém.

**Sem medição testada, não sobe.**

## 2. Nomes padrão
- Meta: `[CLIENTE] - [OBJETIVO] - [TOPO|MEIO|FUNDO] - [AAAA-MM]`; conjunto `[ABERTO|INTERESSE|SEMELHANTE|REMARKETING] - [IDADE|LOCAL]`; anúncio `[FORMATO] - [GANCHO] - [V1|V2|V3]`.
- Google: `[CLIENTE] - [OBJETIVO] - [PESQUISA|PMAX|DISPLAY|YOUTUBE] - [AAAA-MM]`; grupo `[TEMA] - [FUNDO|MEIO|TOPO|MARCA]`; anúncio `[A|B] - [GANCHO]`.

## 3. UTM em todo link
- Meta: `?utm_source=meta&utm_medium=paid&utm_campaign=[CAMPANHA]&utm_content=[CRIATIVO]`
- Google: `?utm_source=google&utm_medium=cpc&utm_campaign=[CAMPANHA]&utm_content=[ANUNCIO]&utm_term=[TERMO]`
- Botão de WhatsApp também leva UTM ou uma mensagem pronta que identifique a campanha.

## 4. Estrutura
**Meta**, públicos que sempre valem criar: remarketing 7 dias (visitou site ou perfil); remarketing 30 dias (assistiu 50% do vídeo); semelhante 1% de compradores ou leads; aberto (Advantage+) só depois de umas 50 conversões no pixel. Nunca misture público frio e quente no mesmo conjunto.

**Google**, pesquisa: pelo menos 3 grupos por intenção (fundo, meio, marca); lista de palavras negativas desde o início; extensões de sitelink, frase de destaque, snippet, local e ligação. Correspondência ampla só com negativas. Pesquisa e PMax com o mesmo objetivo ficam em verbas separadas.

## 5. Rotina de otimização
| Quando | Meta | Google |
|---|---|---|
| Dias 1 a 3 | não pausar, deixar aprender; só ver se gastou e se o evento disparou | não mexer em lance; ver gasto e conversão |
| Semanal | pausar criativo com CTR abaixo de 0,8% e gasto acima de 2x o CPL alvo sem resultado; escalar vencedor em no máximo 20% | pausar termo com gasto acima de 2x o CPL alvo sem conversão; adicionar 3 ou mais negativas pelo relatório de termos |
| Quinzenal | testar novo gancho (mesmo público, mesma oferta) | teste A/B de título |
| Mensal | `/coffee:relatorio-ads` | `/coffee:relatorio-ads` |

Nunca mude a verba mais de 20% (Meta) ou 30% (Google) de uma vez.

## 6. Nunca
Prometer primeira posição, custo por lead fixo ou resultado garantido. Subir sem conversão testada. Pausar no primeiro dia por custo alto. Anúncio que promete o que a página não tem.

## 7. Antes de publicar
Passe o criativo e a página pelo agente `revisor-criativo` (políticas do Meta e do Google, promessa exagerada, CTA único, página aguenta tráfego pago). Registre a campanha no `HISTORICO.md` do cliente.
