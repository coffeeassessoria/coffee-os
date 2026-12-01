// Simulação local da primeira instalação (teste do Eberlin). Não publica nada.
// Roda os scripts reais do Guia numa pasta temporária e gera uma prévia HTML do fluxo.
// Uso: node --no-warnings dev/simular-eberlin.mjs [saida.html]
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..')
const saida = resolve(process.argv[2] ?? join(RAIZ, 'dev', 'preview', 'eberlin.html'))
const pasta = mkdtempSync(join(tmpdir(), 'eberlin-cafe-'))
const cli = (...a) => {
  const r = spawnSync(process.execPath, ['--no-warnings', join(RAIZ, 'scripts', 'coffee-db.mjs'), ...a], { cwd: pasta, encoding: 'utf8' })
  return JSON.parse(r.stdout)
}

// Respostas fictícias, só para o teste.
const RESPOSTAS = {
  vende: 'Café, pão de queijo e combos de café da manhã',
  publico: 'Quem trabalha no bairro e passa antes do expediente',
  meta_mes: 'Vender mais combos de café da manhã',
}
const PERGUNTAS = [['vende', 'O que você vende?'], ['publico', 'Para quem você vende?'], ['meta_mes', 'Qual sua meta desse mês?']]

const conversa = []
const eu = (texto) => conversa.push({ de: 'eberlin', texto })
const guia = (texto, extra = {}) => conversa.push({ de: 'guia', texto, ...extra })
const sistema = (texto) => conversa.push({ de: 'sistema', texto })

eu('/coffee:abrir')
cli('init')
const dia1 = cli('dia')
if (!dia1.primeira_vez) throw new Error('Era para ser a primeira vez.')
const bv = readFileSync(join(RAIZ, 'guia', 'boas-vindas.md'), 'utf8')
const citacoes = [...bv.matchAll(/^> (.+)$/gm)].map((m) => m[1])
guia(citacoes[0])
guia(citacoes[1])
for (const [campo, pergunta] of PERGUNTAS) {
  guia(pergunta)
  eu(RESPOSTAS[campo])
  const p = cli('perfil-salvar', campo, RESPOSTAS[campo])
  sistema(`salvo em business_profile.${campo} (${p.faltando.length ? `faltam ${p.faltando.length}` : 'perfil completo'})`)
  if (p.faltando.length) guia('Anotado.')
}
const fecho = [...bv.split('## 3.')[1].matchAll(/^> (.+)$/gm)].map((m) => m[1])
guia(fecho.join('\n'))

const pedido = 'quero um post para hoje'
eu(pedido)
const s = cli('sugerir', pedido)
const [frase, pergunta] = s.resposta.split(/(?<=\.) (?=Posso|Quer)/)
guia(frase, { comando: s.comando, pergunta })

const { DatabaseSync } = await import('node:sqlite')
const db = new DatabaseSync(join(pasta, '_coffee', 'coffee.db'), { readOnly: true })
const linha = { ...db.prepare('SELECT vende, publico, meta_mes FROM business_profile WHERE id = 1').get() }
db.close()
const amanha = cli('dia')

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const bolha = (m) => {
  if (m.de === 'sistema') return `<div class="sis">✓ ${esc(m.texto)}</div>`
  const cmd = m.comando ? `<div class="cmd"><code>${esc(m.comando)}</code><button class="copiar" data-t="${esc(m.comando)}">Copiar</button></div><p>${esc(m.pergunta)}</p>` : ''
  return `<div class="msg ${m.de}"><span class="quem">${m.de === 'guia' ? 'Guia' : 'Eberlin'}</span><div class="b"><p>${esc(m.texto).replace(/\n/g, '<br>')}</p>${cmd}</div></div>`
}

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Guia Coffee OS: teste Eberlin</title>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;700;800&display=swap" rel="stylesheet">
<style>
:root{--preto:#0A0A0A;--laranja:#FF6B1A;--verde:#C6FF00;--fundo:#FFFCF7}
*{box-sizing:border-box}body{margin:0;background:var(--fundo);color:var(--preto);font-family:Manrope,system-ui,sans-serif}
.topo{background:var(--preto);color:#fff;padding:18px 16px}.topo .in{max-width:760px;margin:auto;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.logo{font-weight:800;font-size:20px}.logo b{color:var(--laranja)}.tag{background:var(--verde);color:var(--preto);border-radius:99px;padding:4px 12px;font-weight:800;font-size:12px}
main{max-width:760px;margin:auto;padding:20px 16px 40px}
.aviso{border:2px dashed var(--preto);border-radius:14px;padding:10px 14px;font-size:14px;font-weight:600;background:#fff}
.chat{margin-top:18px;display:flex;flex-direction:column;gap:10px}
.msg{display:flex;flex-direction:column;max-width:86%}.msg.eberlin{align-self:flex-end;align-items:flex-end}
.quem{font-size:12px;font-weight:800;margin:0 6px 3px}
.b{border:2px solid var(--preto);border-radius:18px;padding:10px 14px;background:#fff}.b p{margin:0;line-height:1.45}.b p+p{margin-top:8px}
.eberlin .b{background:var(--preto);color:#fff;border-color:var(--preto)}
.guia .b{box-shadow:4px 4px 0 var(--laranja)}
.sis{align-self:center;font-size:12px;font-weight:700;background:var(--verde);border-radius:99px;padding:3px 12px}
.cmd{display:flex;gap:8px;align-items:center;justify-content:space-between;background:var(--preto);border-radius:12px;padding:8px 8px 8px 12px;margin:10px 0}
.cmd code{color:var(--verde);font-family:ui-monospace,Consolas,monospace;font-size:14px;overflow-wrap:anywhere}
.copiar{flex:none;background:var(--laranja);color:var(--preto);border:2px solid var(--preto);border-radius:99px;font:800 13px Manrope,sans-serif;padding:8px 14px;cursor:pointer;min-height:40px}
.copiar.ok{background:var(--verde)}
h2{font-size:18px;margin:28px 0 10px}
table{width:100%;border-collapse:collapse;background:#fff;border:2px solid var(--preto);font-size:14px}td,th{border:1px solid #0A0A0A33;padding:8px;text-align:left;vertical-align:top}th{background:var(--preto);color:#fff}
.dia{background:#fff;border:2px solid var(--preto);border-radius:14px;padding:12px 14px;font-weight:700}
</style></head><body>
<div class="topo"><div class="in"><span class="logo">Coffee<b>.IA</b> OS</span><span class="tag">PRÉVIA LOCAL</span><span style="font-weight:600">Teste de primeira instalação: Eberlin</span></div></div>
<main>
<div class="aviso">Simulação local e fictícia. As respostas do Eberlin são de teste. Cada mensagem do Guia veio dos scripts reais do Coffee OS (perfil gravado em SQLite numa pasta temporária). Nada foi publicado.</div>
<section class="chat">${conversa.map(bolha).join('\n')}</section>
<h2>Gravado em _coffee/coffee.db (tabela business_profile)</h2>
<table><tr><th>vende</th><th>publico</th><th>meta_mes</th></tr><tr><td>${esc(linha.vende)}</td><td>${esc(linha.publico)}</td><td>${esc(linha.meta_mes)}</td></tr></table>
<h2>Rodando /abrir de novo (mesma pasta, agenda ainda vazia)</h2>
<div class="dia">${esc(amanha.mensagem)}</div>
</main>
<script>document.querySelectorAll('.copiar').forEach(b=>b.onclick=()=>{navigator.clipboard?.writeText(b.dataset.t).catch(()=>{});b.textContent='Copiado!';b.classList.add('ok');setTimeout(()=>{b.textContent='Copiar';b.classList.remove('ok')},1800)})</script>
</body></html>`

mkdirSync(dirname(saida), { recursive: true })
writeFileSync(saida, html)
writeFileSync(saida.replace(/\.html$/, '.json'), JSON.stringify({ pasta_teste: pasta, conversa, business_profile: linha, proximo_abrir: amanha.mensagem }, null, 2))
console.log(`Prévia: ${saida}`)
