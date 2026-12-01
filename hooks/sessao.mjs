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

// Perfil do Guia (_coffee/coffee.db). Se o Node não tiver SQLite, segue sem ele.
async function perfilDoBanco(pasta) {
  const arquivo = join(pasta, '_coffee', 'coffee.db')
  if (!existsSync(arquivo)) return 'Perfil do Guia: ainda não respondido. No /coffee:abrir, fazer as 3 perguntas de boas-vindas.'
  try {
    process.emitWarning = () => {}
    const { DatabaseSync } = await import('node:sqlite')
    const db = new DatabaseSync(arquivo, { readOnly: true })
    const p = db.prepare('SELECT vende, publico, meta_mes FROM business_profile WHERE id = 1').get() ?? {}
    db.close()
    if (!p.vende || !p.publico || !p.meta_mes) return 'Perfil do Guia: incompleto. No /coffee:abrir, completar as 3 perguntas de boas-vindas.'
    return `Perfil do Guia: vende ${p.vende}; para ${p.publico}; meta do mês: ${p.meta_mes}.`
  } catch { return '' }
}

let contexto
if (!existsSync(join(pasta, '_coffee'))) {
  contexto = [
    '# Coffee OS',
    `O plugin Coffee OS está instalado, mas esta pasta (${pasta}) ainda não é um negócio Coffee: não tem \`_coffee/\`.`,
    'Não mencionar o Coffee OS por conta própria. Se o usuário pedir para usar aqui, rodar `/coffee:abrir` (boas-vindas do Guia, 3 perguntas) ou `/coffee:instalar` (entrevista completa).',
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
  partes.push([
    '## Guia do Coffee OS',
    `A pessoa não precisa saber comando. Em todo pedido livre de conteúdo ou venda ("quero um post", "quero vender o combo"), siga \`${join(raizPlugin, 'comandos', 'guia.md')}\`: responda "Entendi, vou usar /<comando> + ...", mostre o comando montado num bloco de código e pergunte "Posso gerar?" antes de gerar. Se a pessoa travar: "Travou? Digite /ajuda para ver os 8 comandos."`,
    await perfilDoBanco(pasta),
  ].filter(Boolean).join('\n'))
  if (vazios.length) partes.push(`Ainda sem preencher: ${vazios.join(', ')}. Quando uma tarefa depender deles, sugerir \`/coffee:instalar\` uma vez, sem insistir.`)
  partes.push(`Pasta do negócio: ${pasta}. Arquivos do plugin (só leitura): ${raizPlugin}.`)
  contexto = partes.filter(Boolean).join('\n\n')
}

process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: contexto } }))
