# Changelog

Todas as versões do Coffee OS, em linguagem de cliente. Formato: [SemVer](https://semver.org/lang/pt-BR/).
Correção pequena sobe o último número (2.0.1), skill nova sobe o do meio (2.1.0) e mudança que quebra um comando sobe o primeiro (3.0.0).

## Regra de compatibilidade

Comando já vendido não muda de nome. Se um dia precisar mudar, o nome antigo continua funcionando como atalho por pelo menos uma versão, e o CHANGELOG avisa.

## 2.0.0 (2026-12-04)

### Mudou
- Versão do plugin passa de 0.1.0 para 2.0.0. O instalador da chave baixa a versão nova ao rodar o mesmo comando, e o Claude Code só atualiza quando a versão muda.
- Os 3 agentes (`estrategista-seo`, `gestor-trafego`, `revisor-criativo`) ganharam escopo fechado em 4 blocos: quando chamar, o que recebe, o que entrega e o que está fora do escopo.
- Descrições de `planejamento`, `relatorio-ads` e `novo-projeto` reconhecem mais frases do dia a dia ("calendário do mês", "relatório do mês", "onboarding do cliente").
- Manifesto do plugin: autor Coffee.IA e palavras-chave de agência e social media.

### Entrou
- `docs/primeiros-passos.md`: o primeiro resultado em 10 minutos.
- `docs/solucao-de-problemas.md`: os erros mais comuns e o que fazer.
- Teste automático que confere o manifesto, as 38 skills e os 3 agentes.

### Continua igual
- Todos os comandos `/coffee:*`, os atalhos `/post`, `/zap`, `/abrir`..., o instalador por chave e o uso no Codex.

## 0.1.0 (2026-11-30)
- Primeira versão: 38 skills, 3 agentes, Guia, Padrão Coffee, memória do negócio e trava no git.
