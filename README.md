# Coffee OS

O sistema operacional de vendas e marketing da Coffee para o Claude Code (e Codex).

Você instala uma vez. Depois, em qualquer pasta que seja o seu negócio, o Claude já começa sabendo quem você é, o que você vende, como você fala e qual a meta do mês, e trabalha seguindo o **Padrão Coffee**: português simples, segurança em primeiro lugar e foco em venda.

## Instalar

Depois da compra você recebe uma chave por e-mail. Abra o terminal e cole um comando:

- Windows (PowerShell): `irm <endereço do e-mail>/instalar.ps1 | iex`
- Mac ou Linux: `curl -fsSL <endereço do e-mail>/instalar.sh | sh`

O instalador pede a chave, baixa o Coffee OS e liga o plugin no Claude Code. Para atualizar, rode o mesmo comando.

Depois, numa pasta com o nome do seu negócio, digite no Claude Code:

```
/coffee:instalar
```

Uma entrevista de 5 minutos preenche a memória do negócio. Pronto.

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
| `/coffee:abrir` | Abre o dia com foco e pendências comerciais. |
| `/coffee:comercial-ativar` | Liga ou desliga o módulo comercial (fica em stand-by se o negócio não tem vendas). |
| `/coffee:sdr` | Rotina do dia, funil em 7 etapas, ritual de sexta com as 5 taxas e reunião sem falta. |
| `/coffee:atendimento` | Kit de atendimento por canal e resposta pronta para conversas reais. |
| `/coffee:qualificar-lead` | Pontuação de 0 a 100, temperatura, categoria A a D e prazo de retorno. |
| `/coffee:follow-up` | Cadência de prospecção (14 dias) e pós-proposta (D+2, D+4, D+7). |
| `/coffee:resgate-leads` | Missão de resgate de leads parados e nutrição mensal. |
| `/coffee:objecoes` | Respostas às objeções com perguntas e mapa de objeções do negócio. |
| `/coffee:proposta` | Proposta em 3 opções com preço calculado, condições e fechamento. |
| `/coffee:instalar-sfx` | Baixa a biblioteca de efeitos sonoros e cria o catálogo para os vídeos motion. |

As skills comerciais ficam em stand-by quando o negócio não tem vendas e ligam com `/coffee:comercial-ativar`.

Próximos módulos: presença (sites e páginas), conteúdo (artes, carrossel, motion) e gestão (CRM).

## Codex

Copie `AGENTS.md` para a pasta do negócio. Ele faz o Codex seguir o mesmo padrão e as mesmas skills.

## Para quem desenvolve

```
claude plugin validate .
claude --plugin-dir .
```

Licença proprietária: veja `LICENSE`.
