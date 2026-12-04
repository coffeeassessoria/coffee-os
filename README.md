# Coffee OS

O sistema operacional de vendas e marketing da Coffee para o Claude Code (e Codex).

Você instala uma vez. Depois, em qualquer pasta que seja o seu negócio, o Claude já começa sabendo quem você é, o que você vende, como você fala e qual a meta do mês, e trabalha seguindo o **Padrão Coffee**: português simples, segurança em primeiro lugar e foco em venda.

## Instalar

Depois da compra você recebe uma chave por e-mail. Abra o terminal e cole um comando:

- Windows (PowerShell): `irm <endereço do e-mail>/instalar.ps1 | iex`
- Mac ou Linux: `curl -fsSL <endereço do e-mail>/instalar.sh | sh`

O instalador pede a chave, baixa o Coffee OS e liga o plugin no Claude Code. Para atualizar, rode o mesmo comando.

A equipe e os testadores com acesso ao repositório privado podem seguir o [guia de instalação via GitHub](docs/GUIA-INSTALACAO.md) ou consultar a [versão em PDF](docs/Guia-Instalacao-Coffee-OS.pdf).

Depois, numa pasta com o nome do seu negócio, digite no Claude Code:

```
/coffee:instalar
```

Uma entrevista de 5 minutos preenche a memória do negócio. Pronto.

Com pressa? Rode só `/coffee:abrir`: o Guia faz 3 perguntas e já começa a trabalhar. Na pasta do negócio os comandos também funcionam sem o prefixo (`/post`, `/zap`, `/abrir`...).

O Guia guarda o perfil e a agenda em SQLite (`_coffee/coffee.db`), com o SQLite que já vem no Node.js 22.13 ou mais novo. Nada para instalar.

Primeira vez? Siga [docs/primeiros-passos.md](docs/primeiros-passos.md). Deu erro? Veja [docs/solucao-de-problemas.md](docs/solucao-de-problemas.md). O que mudou em cada versão está no [CHANGELOG.md](CHANGELOG.md).

Prefere que a IA faça tudo? Copie o texto de [INSTALAR.md](INSTALAR.md) e cole na conversa.

Venda, chaves e bloqueio de acesso (Stripe + Hostinger): veja [licenca/README.md](licenca/README.md).

## O que vem dentro

| Parte | O que faz |
|---|---|
| Padrão Coffee | Regras que entram em toda conversa: falar simples, nunca pedir senha ou chave, nunca gastar sem autorização, rascunho antes de enviar, foco comercial. |
| Memória do negócio (`_coffee/`) | Negócio, voz, foco e processo comercial, carregados sozinhos em toda sessão. |
| Identidade (`identidade/marca.md`) | Cores, fontes e logo aplicados em toda entrega visual. |
| Trava no git | Pede confirmação antes de comandos que apagam trabalho. |
| `/coffee:instalar` | Liga o sistema no negócio com uma entrevista guiada. |
| Guia (`comandos/guia.md`) | Quem não sabe comando fala do seu jeito ("quero um post para hoje") e o Guia responde com o comando certo montado, pronto para copiar, e pergunta "Posso gerar?". |
| `/coffee:abrir` | Na primeira vez, boas-vindas do Guia com 3 perguntas (salvas em `_coffee/coffee.db`). Depois, abre o dia: posts de hoje, ofertas vencendo e a rotina da semana. |
| `/coffee:planejamento` | Calendário do mês: 12 ideias, 12 artes sugeridas e ordem de postagem. |
| `/coffee:carrossel` | 5 lâminas com Hook, Body e CTA, texto de cada lâmina e legenda. |
| `/coffee:post` | Arte, legenda e mensagem de WhatsApp. |
| `/coffee:campanha-ads` | Arte com preço grande, roteiro de vídeo de 30s e texto do anúncio. |
| `/coffee:reels` | Roteiro de 30s: Hook 0-3s, Body 4-20s, CTA 21-30s. |
| `/coffee:legenda` | 3 legendas: curta, média e de venda. |
| `/coffee:zap` | Mensagem pronta para o WhatsApp, com chamada para comprar. |
| `/coffee:ajuda` | Os 8 comandos do Guia com exemplo pronto. |
| `/coffee:comercial-ativar` | Liga ou desliga o módulo comercial (fica em stand-by se o negócio não tem vendas). |
| `/coffee:sdr` | Rotina do dia, funil em 7 etapas, ritual de sexta com as 5 taxas e reunião sem falta. |
| `/coffee:atendimento` | Kit de atendimento por canal e resposta pronta para conversas reais. |
| `/coffee:qualificar-lead` | Pontuação de 0 a 100, temperatura, categoria A a D e prazo de retorno. |
| `/coffee:follow-up` | Cadência de prospecção (14 dias) e pós-proposta (D+2, D+4, D+7). |
| `/coffee:resgate-leads` | Missão de resgate de leads parados e nutrição mensal. |
| `/coffee:objecoes` | Respostas às objeções com perguntas e mapa de objeções do negócio. |
| `/coffee:proposta` | Proposta em 3 opções com preço calculado, condições e fechamento. |
| `/coffee:instalar-sfx` | Baixa a biblioteca de efeitos sonoros (pacotes .zip no Drive, listados em `sfx/manifesto.json`) e cria o catálogo para os vídeos motion. |
| `/coffee:novo-projeto` | Pasta do cliente com ficha completa (inclui "Nunca usar"), briefing e histórico. |
| `/coffee:guia-visual` | Mede o que o cliente já publica e escreve o guia visual que toda arte segue. |
| `/coffee:aprovar-post` | Fila de aprovação dos posts, um por vez. |
| `/coffee:fotos-ia` | Fotos com IA: arte grátis pelo Claude ou a conta do próprio usuário (Gemini, OpenAI, Higgsfield, Kairogen). |
| `/coffee:motion` | Vídeo motion em camadas, com som da Coffee SFX e conferência medida. |
| `/coffee:edicao-video` | Corta erros, legenda, sincroniza aula gravada, cortes de live e reduz para postar. |
| `/coffee:landing-page` | Site e landing page do briefing ao ar, na Hostinger. |
| `/coffee:publicar-site` | QA e publicação com cópia de segurança e conferência antes e depois. |
| `/coffee:seo` | Plano para aparecer no Google e nas IAs, e o mapa de SEO do site. |
| `/coffee:trafego` | Gestão de Meta Ads e Google Ads: checagem, nomes, UTMs e rotina. |
| `/coffee:relatorio-ads` | Relatório dos anúncios a partir da exportação do gerenciador. |
| `/coffee:responder-avaliacoes` | Respostas para avaliações do Google por nota. |
| `/coffee:email-profissional` | E-mails para cliente, fornecedor e cobrança. |
| `/coffee:analisar-dados` | Análise de planilhas e exportações com conclusões em português simples. |
| `/coffee:entregar` | Revisa pelo Padrão de Qualidade, organiza a pasta, LEIA-ME e histórico. |
| `/coffee:atualizar` | Atualiza a memória do negócio. |
| `/coffee:salvar` | Salva o trabalho no Git (envio só quando pedir). |
| `/coffee:mapear-rotinas` | Transforma tarefas repetidas em skills do próprio negócio. |

Agentes especialistas, cada um com escopo fechado (quando chamar, o que recebe, o que entrega e o que não faz): `estrategista-seo`, `gestor-trafego` e `revisor-criativo`. Padrões de qualidade e de arte em `padrao/`.

As skills comerciais ficam em stand-by quando o negócio não tem vendas e ligam com `/coffee:comercial-ativar`.

Próximos módulos: presença (sites e páginas), conteúdo (artes, carrossel, motion) e gestão (CRM).

## Codex

Copie `AGENTS.md` para a pasta do negócio. Ele faz o Codex seguir o mesmo padrão e as mesmas skills.

## Para quem desenvolve

```
claude plugin validate .
claude --plugin-dir .
node --test
```

Licença proprietária: veja `LICENSE`.
