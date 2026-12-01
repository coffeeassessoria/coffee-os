# Coffee OS

O sistema operacional de vendas e marketing da Coffee para o Claude Code (e Codex).

Você instala uma vez. Depois, em qualquer pasta que seja o seu negócio, o Claude já começa sabendo quem você é, o que você vende, como você fala e qual a meta do mês, e trabalha seguindo o **Padrão Coffee**: português simples, segurança em primeiro lugar e foco em venda.

## Instalar

**Primeira vez? Siga o [Guia de instalação passo a passo](docs/GUIA-INSTALACAO.md)** ou baixe a [versão em PDF](docs/Guia-Instalacao-Coffee-OS.pdf) (Windows e Mac, do zero, com solução de problemas).

Já tem o Claude Code e o acesso ao repositório? No Claude Code, em qualquer pasta:

```
/plugin marketplace add coffeeassessoria/coffee-os
/plugin install coffee@coffee-os
```

Depois, numa pasta com o nome do seu negócio:

```
/coffee:instalar
```

Uma entrevista de 5 minutos preenche a memória do negócio. Pronto.

Com pressa? Rode só `/coffee:abrir`: o Guia faz 3 perguntas e já começa a trabalhar. Na pasta do negócio os comandos também funcionam sem o prefixo (`/post`, `/zap`, `/abrir`...).

O Guia guarda o perfil e a agenda em SQLite (`_coffee/coffee.db`), com o SQLite que já vem no Node.js 22.13 ou mais novo. Nada para instalar.

Prefere que a IA faça tudo? Copie o texto de [INSTALAR.md](INSTALAR.md) e cole na conversa.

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
