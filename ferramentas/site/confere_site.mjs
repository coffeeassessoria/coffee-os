// Coffee OS: confere o site inteiro antes e depois de cada publicação.
// paginas.json: {"base": "https://dominio.com.br", "paginas": ["/", "/obrigado.html", "/privacidade.html"]}
// Uso: node confere_site.mjs paginas.json antes.json      (grava o retrato)
//      node confere_site.mjs paginas.json depois.json --comparar antes.json
// Para cada página: código HTTP, título, H1 e se o botão principal aparece. Propriedade da Coffee Assessoria.
import { createRequire } from 'node:module'
import { execSync } from 'node:child_process'
import { join } from 'node:path'
// Playwright do projeto ou o instalado globalmente (npm i -g playwright)
async function carregaPlaywright () {
  try { return await import('playwright') } catch {}
  try { const raiz = execSync('npm root -g', { encoding: 'utf8' }).trim(); return createRequire(join(raiz, 'x.js'))('playwright') } catch {}
  console.error('Playwright não encontrado. Instale com: npm i -g playwright && npx playwright install chromium'); process.exit(1)
}
const { chromium } = await carregaPlaywright()
import { readFileSync, writeFileSync } from 'node:fs'
const [cfgArq, saida] = process.argv.slice(2)
if (!cfgArq || !saida) { console.error('Uso: node confere_site.mjs paginas.json saida.json [--comparar antes.json]'); process.exit(1) }
const ci = process.argv.indexOf('--comparar'); const antes = ci > 0 ? JSON.parse(readFileSync(process.argv[ci + 1], 'utf8')) : null
const cfg = JSON.parse(readFileSync(cfgArq, 'utf8'))
const nav = await chromium.launch(); const pg = await nav.newPage({ viewport: { width: 390, height: 844 } })
const ret = {}
for (const p of cfg.paginas) {
  const url = cfg.base.replace(/\/$/, '') + p
  let st = 0; try { const r = await pg.goto(url + (url.includes('?') ? '&' : '?') + 'coffee=' + Date.now(), { waitUntil: 'networkidle', timeout: 30000 }); st = r ? r.status() : 0 } catch { st = -1 }
  const d = st > 0 ? await pg.evaluate(() => ({ titulo: document.title, h1: (document.querySelector('h1') || {}).innerText || '', botao: !!document.querySelector('[data-principal], .botao, .btn, a[href*="wa.me"]') })) : {}
  ret[p] = { status: st, ...d }
  const a = antes && antes[p]; const muda = a ? Object.keys(ret[p]).filter((k) => JSON.stringify(a[k]) !== JSON.stringify(ret[p][k])) : []
  console.log(`${st === 200 ? 'ok ' : 'ERRO'} ${st} ${p}  ${d.titulo || ''}${muda.length ? '  MUDOU: ' + muda.join(', ') : ''}`)
}
await nav.close(); writeFileSync(saida, JSON.stringify(ret, null, 1))
const ruins = Object.values(ret).filter((r) => r.status !== 200).length
if (ruins) { console.log(`${ruins} página(s) com erro. Corrija ou desfaça antes de seguir.`); process.exit(1) }
