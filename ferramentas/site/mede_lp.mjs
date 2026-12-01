// Coffee OS: mede a landing page em 10 tamanhos de tela (celular a desktop), com o movimento desligado.
// Uso: node mede_lp.mjs http://127.0.0.1:8791/index.html [--prints pasta]
// Confere: rolagem lateral, H1 único, botão principal inteiro na primeira tela, alvos de toque < 44 px,
// placeholders [[ esquecidos. Precisa do Playwright. Propriedade da Coffee Assessoria.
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
import { mkdirSync } from 'node:fs'
const url = process.argv[2]
if (!url) { console.error('Uso: node mede_lp.mjs <url> [--prints pasta]'); process.exit(1) }
const pi = process.argv.indexOf('--prints'); const prints = pi > 0 ? process.argv[pi + 1] : null
if (prints) mkdirSync(prints, { recursive: true })
const tamanhos = [[320, 640], [360, 740], [375, 667], [390, 844], [414, 896], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1600, 1000]]
const nav = await chromium.launch()
let falhas = 0
for (const [w, h] of tamanhos) {
  const pg = await nav.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })
  await pg.goto(url, { waitUntil: 'networkidle' })
  await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
  await pg.evaluate(() => document.documentElement.classList.remove('anima'))
  const r = await pg.evaluate(() => {
    const vis = (e) => { const s = getComputedStyle(e); const b = e.getBoundingClientRect(); return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0 && b.width > 0 && b.height > 0 }
    const h1 = [...document.querySelectorAll('h1')].filter(vis).length
    const botao = document.querySelector('[data-principal], .botao, .btn, a[href*="wa.me"], button')
    const bb = botao ? botao.getBoundingClientRect() : null
    const pequenos = [...document.querySelectorAll('a,button,input,select,textarea')].filter(vis)
      .filter((e) => { const b = e.getBoundingClientRect(); return b.height < 44 && b.width < 44 }).length
    return {
      lateral: document.documentElement.scrollWidth - innerWidth, h1,
      botao: bb ? bb.top >= 0 && bb.bottom <= innerHeight && bb.left >= 0 && bb.right <= innerWidth : false,
      pequenos, placeholder: document.body.innerHTML.includes('[[')
    }
  })
  const p = []
  if (r.lateral > 0) p.push(`rolagem lateral ${r.lateral}px`)
  if (r.h1 !== 1) p.push(`${r.h1} H1 visíveis`)
  if (!r.botao) p.push('botão principal fora da primeira tela')
  if (r.pequenos) p.push(`${r.pequenos} alvos de toque < 44px`)
  if (r.placeholder) p.push('placeholder [[ ]] esquecido')
  falhas += p.length
  console.log(`${String(w).padStart(4)}x${h}  ${p.length ? 'PROBLEMA: ' + p.join('; ') : 'ok'}`)
  if (prints) await pg.screenshot({ path: `${prints}/${w}x${h}.png`, fullPage: false })
  await pg.close()
}
await nav.close()
console.log(falhas ? `${falhas} problema(s). Corrija e meça de novo.` : 'Tudo ok. Agora OLHE os prints.')
process.exit(falhas ? 1 : 0)
