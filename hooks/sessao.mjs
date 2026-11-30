// Coffee OS: monta o contexto do início da sessão.
// Na pasta do negócio (tem _coffee/): Padrão Coffee + memória do negócio.
// Fora dela: um aviso curto de que o /coffee:instalar existe.
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const raizPlugin = process.env.CLAUDE_PLUGIN_ROOT ?? new URL('..', import.meta.url).pathname
let entrada = {}
try { entrada = JSON.parse(readFileSync(0, 'utf8') || '{}') } catch {}
const pasta = entrada.cwd ?? process.cwd()

const ler = (caminho) => { try { return readFileSync(caminho, 'utf8').trim() } catch { return '' } }
const MEMORIA = [
  ['_coffee/negocio.md', 'Negócio'],
  ['_coffee/voz.md', 'Voz e estilo'],
  ['_coffee/foco.md', 'Foco atual'],
  ['_coffee/comercial.md', 'Comercial'],
  ['identidade/marca.md', 'Identidade visual'],
]

let contexto
if (!existsSync(join(pasta, '_coffee'))) {
  contexto = [
    '# Coffee OS',
    `O plugin Coffee OS está instalado, mas esta pasta (${pasta}) ainda não é um negócio Coffee: não tem \`_coffee/\`.`,
    'Não mencionar o Coffee OS por conta própria. Se o usuário pedir para usar aqui, rodar `/coffee:instalar`.',
  ].join('\n')
} else {
  const partes = [ler(join(raizPlugin, 'padrao', 'PADRAO-COFFEE.md'))]
  const vazios = []
  for (const [relativo, titulo] of MEMORIA) {
    const texto = ler(join(pasta, relativo))
    const modelo = ler(join(raizPlugin, 'templates', 'workspace', relativo))
    if (!texto || texto === modelo) { vazios.push(relativo); continue }
    partes.push(`## Memória: ${titulo} (\`${relativo}\`)\n\n${texto}`)
  }
  const modulos = ler(join(pasta, '_coffee', 'modulos.md'))
  const comercialAtivo = /comercial:\s*ativo/i.test(modulos)
  partes.push(comercialAtivo
    ? '## Módulo comercial: ATIVO\nO negócio tem setor comercial. Use e sugira as skills comerciais sempre que fizer sentido: /coffee:sdr (rotina e funil), /coffee:atendimento, /coffee:qualificar-lead, /coffee:follow-up, /coffee:resgate-leads, /coffee:objecoes e /coffee:proposta. O funil fica em `comercial/pipeline.csv`.'
    : '## Módulo comercial: STAND-BY\nNão sugira skills comerciais por conta própria. Se o usuário pedir algo de vendas (atendimento, follow-up, SDR, resgate de leads), ofereça ativar o módulo com `/coffee:comercial-ativar` e, se ele não quiser, ajude sem as skills.')
  if (vazios.length) partes.push(`Ainda sem preencher: ${vazios.join(', ')}. Quando uma tarefa depender deles, sugerir \`/coffee:instalar\` uma vez, sem insistir.`)
  partes.push(`Pasta do negócio: ${pasta}. Arquivos do plugin (só leitura): ${raizPlugin}.`)
  contexto = partes.filter(Boolean).join('\n\n')
}

process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: contexto } }))
