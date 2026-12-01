// Coffee OS: memória do Guia em SQLite (_coffee/coffee.db) e tradução de pedido livre em comando.
// Uso (sempre na pasta do negócio):
//   node --no-warnings coffee-db.mjs init
//   node --no-warnings coffee-db.mjs perfil
//   node --no-warnings coffee-db.mjs perfil-salvar <vende|publico|meta_mes> "<resposta>"
//   node --no-warnings coffee-db.mjs sugerir "<o que a pessoa escreveu>"
//   node --no-warnings coffee-db.mjs dia [AAAA-MM-DD]
//   node --no-warnings coffee-db.mjs agenda-importar <arquivo.json>
//   node --no-warnings coffee-db.mjs agenda-feito <id>
//   node --no-warnings coffee-db.mjs oferta-add "<oferta>" <AAAA-MM-DD>
//   node --no-warnings coffee-db.mjs historico-add <comando> "<pedido>" [pasta-da-entrega]
// Requer Node.js 22.13 ou mais novo (SQLite embutido, sem instalar nada).
import { readFileSync, existsSync, mkdirSync, cpSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..')
export const CATALOGO = JSON.parse(readFileSync(join(RAIZ, 'guia', 'comandos.json'), 'utf8'))
const CAMPOS = ['vende', 'publico', 'meta_mes']
const TIPOS_POST = ['post', 'carrossel', 'reels', 'campanha-ads', 'legenda']

async function abrirBanco(pasta) {
  let DatabaseSync
  try { ({ DatabaseSync } = await import('node:sqlite')) } catch {
    throw new Error('Este computador tem um Node.js antigo. Atualize em nodejs.org (versão LTS) e tente de novo.')
  }
  mkdirSync(join(pasta, '_coffee'), { recursive: true })
  const db = new DatabaseSync(join(pasta, '_coffee', 'coffee.db'))
  db.exec(`
    CREATE TABLE IF NOT EXISTS business_profile (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      vende TEXT, publico TEXT, meta_mes TEXT, criado_em TEXT, atualizado_em TEXT);
    CREATE TABLE IF NOT EXISTS agenda (
      id INTEGER PRIMARY KEY, data TEXT NOT NULL, tipo TEXT NOT NULL, titulo TEXT NOT NULL,
      comando TEXT, feito INTEGER NOT NULL DEFAULT 0, criado_em TEXT);
    CREATE TABLE IF NOT EXISTS ofertas (
      id INTEGER PRIMARY KEY, titulo TEXT NOT NULL, vence_em TEXT, criado_em TEXT);
    CREATE TABLE IF NOT EXISTS historico (
      id INTEGER PRIMARY KEY, data TEXT NOT NULL, comando TEXT NOT NULL, entrada TEXT, pasta TEXT);`)
  return db
}

const agora = () => new Date().toISOString()
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const deIso = (s) => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d) }
const somaDias = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

// Liga a pasta do negócio sem sobrescrever nada que já exista.
export async function init(pasta) {
  const criou = !existsSync(join(pasta, '_coffee'))
  cpSync(join(RAIZ, 'templates', 'workspace'), pasta, { recursive: true, force: false, errorOnExist: false })
  const db = await abrirBanco(pasta)
  db.close()
  return { ok: true, pasta_criada: criou, banco: '_coffee/coffee.db' }
}

export async function perfil(pasta) {
  const db = await abrirBanco(pasta)
  const p = db.prepare('SELECT vende, publico, meta_mes, atualizado_em FROM business_profile WHERE id = 1').get() ?? {}
  db.close()
  const faltando = CAMPOS.filter((c) => !p[c])
  return { ...p, completo: faltando.length === 0, faltando }
}

export async function perfilSalvar(pasta, campo, valor) {
  if (!CAMPOS.includes(campo)) throw new Error(`Campo inválido: ${campo}. Use ${CAMPOS.join(', ')}.`)
  const texto = String(valor ?? '').trim()
  if (!texto) throw new Error('Resposta vazia.')
  const db = await abrirBanco(pasta)
  db.prepare(`INSERT INTO business_profile (id, ${campo}, criado_em, atualizado_em) VALUES (1, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET ${campo} = excluded.${campo}, atualizado_em = excluded.atualizado_em`).run(texto, agora(), agora())
  db.close()
  return perfil(pasta)
}

// Palavras que só enfeitam o pedido ("quero um post para hoje").
const ENFEITE = new Set(['quero', 'queria', 'preciso', 'precisava', 'vamos', 'bora', 'eu', 'me', 'faz', 'faca', 'fazer',
  'cria', 'criar', 'gera', 'gerar', 'monta', 'montar', 'manda', 'mandar', 'escreve', 'escrever', 'um', 'uma', 'uns', 'umas',
  'o', 'a', 'os', 'as', 'de', 'do', 'da', 'para', 'pra', 'pro', 'sobre', 'com', 'novo', 'nova', 'hoje', 'agora', 'dia',
  'meu', 'minha', 'por', 'favor', 'ai', 'aqui', 'ja', 'mais', 'algo',
  'vender', 'vende', 'postar', 'anunciar', 'planejar', 'ensinar', 'gravar', 'impulsionar', 'lancar',
  'post', 'posts', 'postagem', 'carrossel', 'carrocel', 'reels', 'reel', 'legenda', 'legendas', 'zap', 'whatsapp', 'whats',
  'mensagem', 'anuncio', 'ads', 'planejamento', 'calendario', 'video', 'roteiro'])
const FIM = new Set(['hoje', 'agora', 'favor', 'por', 'para', 'pra', 'ai', 'ja', 'de', 'do', 'da'])
const VAZIO = new Set([...FIM, 'mes', 'semana', 'o', 'a', 'meu', 'minha', 'um', 'uma', 'proximo', 'proxima', 'esse', 'essa', 'este', 'esta'])

function sobra(texto) {
  const palavras = texto.replace(/[?!.]+$/, '').trim().split(/\s+/).filter(Boolean)
  while (palavras.length && ENFEITE.has(norm(palavras[0]))) palavras.shift()
  while (palavras.length && FIM.has(norm(palavras.at(-1)))) palavras.pop()
  return palavras.every((p) => VAZIO.has(norm(p))) ? '' : palavras.join(' ')
}

const temTermo = (alvo, termo) => new RegExp(`(^|[^a-z0-9])${termo}($|[^a-z0-9])`).test(alvo)

// Traduz o pedido livre no comando certo, já montado.
export function sugerir(texto, perfilAtual = {}) {
  const alvo = norm(String(texto ?? ''))
  const { comandos, ajuda } = CATALOGO
  let escolhido = comandos.find((c) => c.fortes.some((t) => temTermo(alvo, t)))
  let porVenda = false
  if (!escolhido) {
    if (ajuda.gatilhos.some((t) => temTermo(alvo, t))) {
      return { id: 'ajuda', comando: '/ajuda', resposta: 'Sem problema. Digite /ajuda para ver os 8 comandos.' }
    }
    escolhido = comandos.find((c) => c.gatilhos.some((t) => temTermo(alvo, t)))
    porVenda = escolhido?.id === 'zap'
  }
  if (!escolhido) {
    return { id: null, comando: null, resposta: 'Não entendi direito. Me fala em uma frase o que você quer vender ou postar. Travou? Digite /ajuda para ver os 8 comandos.' }
  }
  const minuscula = (t) => (t && /^\p{Lu}\p{Ll}/u.test(t) ? t[0].toLowerCase() + t.slice(1) : t)
  const valores = {
    vende: minuscula(perfilAtual.vende) || 'o que você vende',
    publico: perfilAtual.publico || 'seu cliente',
    meta: perfilAtual.meta_mes || 'sua meta do mês',
  }
  const extra = escolhido.id === 'abrir' ? '' : sobra(String(texto ?? ''))
  const modelo = extra ? escolhido.montar : escolhido.padrao
  const argumento = modelo.replace('{texto}', extra).replace(/\{(\w+)\}/g, (_, k) => valores[k] ?? '').trim()
  const comando = `/${escolhido.id}${argumento ? ` ${argumento}` : ''}`
  const pergunta = porVenda && escolhido.pergunta_venda ? escolhido.pergunta_venda : escolhido.pergunta
  return {
    id: escolhido.id,
    comando,
    comando_plugin: comando.replace(/^\//, '/coffee:'),
    entrega: escolhido.entrega,
    resposta: `Entendi, vou usar /${escolhido.id}${argumento ? ` + ${argumento}` : ''}. ${pergunta}`,
  }
}

// O que fazer hoje: rotina do dia da semana + agenda + ofertas perto de vencer.
export async function dia(pasta, dataIso, hora = new Date().getHours()) {
  const hoje = dataIso ? deIso(dataIso) : new Date()
  const h = iso(hoje)
  const amanha = iso(somaDias(hoje, 1))
  const db = await abrirBanco(pasta)
  const p = db.prepare('SELECT vende, publico, meta_mes FROM business_profile WHERE id = 1').get() ?? {}
  const marcas = TIPOS_POST.map(() => '?').join(',')
  const posts = db.prepare(`SELECT id, tipo, titulo, comando FROM agenda WHERE data = ? AND feito = 0 AND tipo IN (${marcas}) ORDER BY id`).all(h, ...TIPOS_POST)
  const vencendo = db.prepare('SELECT id, titulo, vence_em FROM ofertas WHERE vence_em IN (?, ?) ORDER BY vence_em').all(h, amanha)
  const semanaDia = hoje.getDay()
  const rotina = CATALOGO.rotina[String(semanaDia)]
  let resumo = null
  if (semanaDia === 5) {
    const segunda = iso(somaDias(hoje, -4))
    resumo = {
      de: segunda, ate: h,
      gerados: db.prepare('SELECT comando, COUNT(*) AS total FROM historico WHERE data BETWEEN ? AND ? GROUP BY comando ORDER BY total DESC').all(segunda, h),
      agenda_feita: db.prepare('SELECT COUNT(*) AS n FROM agenda WHERE data BETWEEN ? AND ? AND feito = 1').get(segunda, h).n,
      agenda_pendente: db.prepare('SELECT COUNT(*) AS n FROM agenda WHERE data BETWEEN ? AND ? AND feito = 0').get(segunda, h).n,
      ofertas: db.prepare('SELECT titulo, vence_em FROM ofertas WHERE substr(criado_em, 1, 10) BETWEEN ? AND ?').all(segunda, h),
    }
  }
  db.close()

  const saudacao = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite'
  const amanhaN = vencendo.filter((o) => o.vence_em === amanha).length
  const hojeN = vencendo.length - amanhaN
  const partes = []
  if (posts.length) partes.push(`${plural(posts.length, 'post', 'posts')} para fazer`)
  if (hojeN) partes.push(`${plural(hojeN, 'oferta que vence', 'ofertas que vencem')} hoje`)
  if (amanhaN) partes.push(`${plural(amanhaN, 'oferta que vence', 'ofertas que vencem')} amanhã`)
  const sugestao = rotina.comando === 'resumo' ? null : `/${rotina.comando}`
  const mensagem = partes.length
    ? `${saudacao}! Hoje você tem ${partes.join(' e ')}. Quer que eu gere?`
    : `${saudacao}! Hoje é ${rotina.dia.toLowerCase()}: ${rotina.tarefa}.${sugestao ? ` Quer que eu monte o ${sugestao}?` : ' Quer ver o resumo da semana?'}`

  const semana = ['1', '2', '3', '4', '5', '6'].map((k) => {
    const r = CATALOGO.rotina[k]
    return { dia: r.dia, tarefa: r.tarefa, comando: r.comando === 'resumo' ? 'resumo' : `/${r.comando}`, hoje: Number(k) === semanaDia }
  })
  return {
    data: h, primeira_vez: CAMPOS.some((c) => !p[c]), perfil: p, mensagem,
    rotina_hoje: { ...rotina, sugestao }, posts_hoje: posts, ofertas_vencendo: vencendo, semana, resumo_semana: resumo,
  }
}

export async function agendaImportar(pasta, itens) {
  if (!Array.isArray(itens)) throw new Error('O arquivo precisa ser uma lista de itens.')
  const db = await abrirBanco(pasta)
  const ins = db.prepare('INSERT INTO agenda (data, tipo, titulo, comando, criado_em) VALUES (?, ?, ?, ?, ?)')
  let n = 0
  for (const i of itens) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(i.data ?? '') || !i.tipo || !i.titulo) continue
    ins.run(i.data, i.tipo, i.titulo, i.comando ?? null, agora()); n++
  }
  db.close()
  return { importados: n, ignorados: itens.length - n }
}

export async function agendaFeito(pasta, id) {
  const db = await abrirBanco(pasta)
  const r = db.prepare('UPDATE agenda SET feito = 1 WHERE id = ?').run(Number(id))
  db.close()
  return { atualizado: r.changes === 1 }
}

export async function ofertaAdd(pasta, titulo, venceEm) {
  if (!titulo || !/^\d{4}-\d{2}-\d{2}$/.test(venceEm ?? '')) throw new Error('Use: oferta-add "<oferta>" AAAA-MM-DD')
  const db = await abrirBanco(pasta)
  const r = db.prepare('INSERT INTO ofertas (titulo, vence_em, criado_em) VALUES (?, ?, ?)').run(titulo, venceEm, agora())
  db.close()
  return { id: Number(r.lastInsertRowid) }
}

export async function historicoAdd(pasta, comando, entrada, destino, dataIso) {
  if (!comando) throw new Error('Use: historico-add <comando> "<pedido>" [pasta]')
  const db = await abrirBanco(pasta)
  db.prepare('INSERT INTO historico (data, comando, entrada, pasta) VALUES (?, ?, ?, ?)').run(dataIso ?? iso(new Date()), comando.replace(/^\/(coffee:)?/, ''), entrada ?? '', destino ?? '')
  db.close()
  return { ok: true }
}

async function principal([acao, ...args]) {
  const pasta = process.cwd()
  switch (acao) {
    case 'init': return init(pasta)
    case 'perfil': return perfil(pasta)
    case 'perfil-salvar': return perfilSalvar(pasta, args[0], args.slice(1).join(' '))
    case 'sugerir': return sugerir(args.join(' '), await perfil(pasta))
    case 'dia': return dia(pasta, args[0])
    case 'agenda-importar': return agendaImportar(pasta, JSON.parse(readFileSync(args[0], 'utf8')))
    case 'agenda-feito': return agendaFeito(pasta, args[0])
    case 'oferta-add': return ofertaAdd(pasta, args[0], args[1])
    case 'historico-add': return historicoAdd(pasta, args[0], args[1], args[2])
    default: throw new Error('Ação desconhecida. Veja o topo de scripts/coffee-db.mjs.')
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  principal(process.argv.slice(2))
    .then((r) => process.stdout.write(JSON.stringify(r) + '\n'))
    .catch((e) => { process.stdout.write(JSON.stringify({ erro: e.message }) + '\n'); process.exitCode = 1 })
}
