# Coffee OS

O sistema operacional de vendas e marketing da Coffee para o Claude Code (e Codex).

Você instala uma vez. Depois, em qualquer pasta que seja o seu negócio, o Claude já começa sabendo quem você é, o que você vende, como você fala e qual a meta do mês, e trabalha seguindo o **Padrão Coffee**: português simples, segurança em primeiro lugar e foco em venda.

## Instalar

No Claude Code, em qualquer pasta:

```
/plugin marketplace add coffeeassessoria/coffee-os
/plugin install coffee@coffee-os
```

Depois, numa pasta com o nome do seu negócio:

```
/coffee:instalar
```

Uma entrevista de 5 minutos preenche a memória do negócio. Pronto.

Prefere que a IA faça tudo? Copie o texto de [INSTALAR.md](INSTALAR.md) e cole na conversa.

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
| `/coffee:instalar-sfx` | Baixa a biblioteca de efeitos sonoros e cria o catálogo para os vídeos motion. |

Próximos módulos: comercial (atendimento, SDR, follow-up, resgate de leads), presença (sites e páginas), conteúdo (artes, carrossel, motion) e gestão (CRM).

## Codex

Copie `AGENTS.md` para a pasta do negócio. Ele faz o Codex seguir o mesmo padrão e as mesmas skills.

## Para quem desenvolve

```
claude plugin validate .
claude --plugin-dir .
```

Licença proprietária: veja `LICENSE`.
