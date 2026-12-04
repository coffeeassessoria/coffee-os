// Confere o manifesto, as skills e os agentes do plugin. Rodar na raiz: node --test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..')
const ler = (...p) => readFileSync(join(RAIZ, ...p), 'utf8')
const json = (...p) => JSON.parse(ler(...p))
const frente = (texto) => (texto.match(/^---\n([\s\S]*?)\n---/) ?? [])[1] ?? ''
const campo = (fm, nome) => {
  const m = fm.match(new RegExp(`^${nome}:\\s*(>\\s*\\n((?:\\s{2,}.*\\n?)+)|.*)$`, 'm'))
  if (!m) return ''
  return (m[2] ?? m[1]).replace(/\s+/g, ' ').trim()
}

test('manifesto: nome "coffee" mantém os comandos /coffee:* e o instalador coffee@coffee-os', () => {
  const p = json('.claude-plugin', 'plugin.json')
  assert.equal(p.name, 'coffee')
  assert.match(p.version, /^\d+\.\d+\.\d+$/)
  assert.ok(p.author?.name)
  for (const chave of ['commands', 'agents']) assert.equal(p[chave], undefined, `"${chave}" substitui a pasta padrão; não declarar`)
  const m = json('.claude-plugin', 'marketplace.json')
  assert.equal(m.name, 'coffee-os')
  assert.equal(m.plugins[0].name, p.name)
  assert.equal(m.plugins[0].version, undefined, 'versão só no plugin.json')
  for (const f of ['licenca/instalador/instalar.ps1', 'licenca/instalador/instalar.sh']) assert.match(ler(f), /coffee@coffee-os/)
})

test('CHANGELOG tem a versão atual', () => {
  const { version } = json('.claude-plugin', 'plugin.json')
  assert.match(ler('CHANGELOG.md'), new RegExp(`^## ${version.replace(/\./g, '\\.')} `, 'm'))
})

test('skills: nome igual à pasta e descrição que diz quando usar', () => {
  const pastas = readdirSync(join(RAIZ, 'skills'))
  assert.equal(pastas.length, 38)
  for (const nome of pastas) {
    const fm = frente(ler('skills', nome, 'SKILL.md'))
    assert.equal(campo(fm, 'name'), nome)
    const d = campo(fm, 'description')
    assert.ok(d.length > 40 && d.length <= 1536, `${nome}: descrição com ${d.length} caracteres`)
    assert.match(d, /\bUse (quando|sempre|para|ao)\b/, `${nome}: descrição sem gatilho`)
  }
})

test('agentes: 4 blocos na mesma ordem', () => {
  const blocos = ['## Quando chamar', '## O que recebe', '## O que entrega', '## Fora do escopo']
  for (const f of readdirSync(join(RAIZ, 'agents'))) {
    const t = ler('agents', f)
    assert.equal(campo(frente(t), 'name'), f.replace(/\.md$/, ''))
    const pos = blocos.map((b) => t.indexOf(b))
    assert.ok(pos.every((p, i) => p > 0 && (i === 0 || p > pos[i - 1])), `${f}: blocos fora de ordem`)
  }
})

