// Coffee OS: transforma arte.html em PNG usando o Edge ou o Chrome que já estão no computador.
// Uso: node arte-png.mjs <arte.html> [--lamina N] [--tamanho 1080x1350]
// Não instala nada. Se não achar navegador, avisa e sai sem erro grave.
import { existsSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { resolve, dirname, basename, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const args = process.argv.slice(2)
const arquivo = args.find((a) => !a.startsWith('--') && !/^\d+(x\d+)?$/.test(a))
const valor = (nome) => { const i = args.indexOf(nome); return i >= 0 ? args[i + 1] : undefined }
const lamina = Number(valor('--lamina') ?? 0)
const [largura, altura] = (valor('--tamanho') ?? '1080x1350').split('x').map(Number)

function acharNavegador() {
  const env = process.env
  const candidatos = [env.COFFEE_NAVEGADOR]
  if (process.platform === 'win32') {
    for (const base of [env['ProgramFiles(x86)'], env.ProgramFiles, env.LOCALAPPDATA]) {
      if (!base) continue
      candidatos.push(join(base, 'Microsoft', 'Edge', 'Application', 'msedge.exe'), join(base, 'Google', 'Chrome', 'Application', 'chrome.exe'))
    }
  } else if (process.platform === 'darwin') {
    candidatos.push('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge')
  } else {
    for (const nome of ['google-chrome', 'chromium', 'chromium-browser', 'microsoft-edge']) {
      const r = spawnSync('which', [nome], { encoding: 'utf8' })
      if (r.status === 0) candidatos.push(r.stdout.trim())
    }
  }
  return candidatos.find((c) => c && existsSync(c))
}

if (!arquivo || !existsSync(arquivo)) {
  console.log('Não achei o arquivo da arte. Use: node arte-png.mjs entregas/<pasta>/arte.html')
  process.exit(1)
}
const navegador = acharNavegador()
if (!navegador) {
  console.log('Não achei Edge nem Chrome neste computador. Abra o arte.html no navegador e tire um print.')
  process.exit(0)
}

const origem = resolve(arquivo)
let alvo = origem
if (lamina > 0) {
  // Mostra só a lâmina pedida (uma <section> por lâmina) numa cópia temporária ao lado da original.
  const estilo = `<style>body{margin:0}section{display:none!important}section:nth-of-type(${lamina}){display:block!important}</style>`
  alvo = join(dirname(origem), `.lamina-${lamina}-${basename(origem)}`)
  writeFileSync(alvo, readFileSync(origem, 'utf8').replace(/<\/head>/i, `${estilo}</head>`))
}
const saida = origem.replace(/\.html?$/i, lamina > 0 ? `-${lamina}.png` : '.png')
const extras = process.platform === 'linux' ? ['--no-sandbox'] : []
const r = spawnSync(navegador, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', ...extras,
  `--window-size=${largura},${altura}`, `--screenshot=${saida}`, pathToFileURL(alvo).href,
], { encoding: 'utf8', timeout: 60000 })
if (alvo !== origem) rmSync(alvo, { force: true })

if (existsSync(saida)) console.log(`Imagem pronta: ${saida}`)
else { console.log('Não consegui gerar a imagem. Abra o arte.html no navegador e tire um print.'); if (r.stderr) console.error(r.stderr.slice(0, 400)) }
