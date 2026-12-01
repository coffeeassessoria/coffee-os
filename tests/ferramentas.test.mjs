// Coffee OS: todas as ferramentas compilam e as que dispensam dependências respondem.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readdirSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..', 'ferramentas')
const todos = (d) => readdirSync(d).flatMap((n) => statSync(join(d, n)).isDirectory() ? todos(join(d, n)) : [join(d, n)])
const arquivos = todos(RAIZ)
const py = process.platform === 'win32' ? 'python' : 'python3'

test('ferramentas Python compilam', () => {
  for (const f of arquivos.filter((f) => f.endsWith('.py'))) execFileSync(py, ['-m', 'py_compile', f])
})
test('ferramentas Node têm sintaxe válida', () => {
  for (const f of arquivos.filter((f) => f.endsWith('.mjs') || f.endsWith('.js'))) execFileSync(process.execPath, ['--check', f])
})
test('toda ferramenta declara a autoria Coffee', () => {
  for (const f of arquivos.filter((f) => /\.(py|mjs|php)$/.test(f) || f.endsWith('app.js'))) {
    assert.match(execFileSync(py, ['-c', 'import sys;print(open(sys.argv[1],encoding="utf-8").read())', f], { encoding: 'utf8' }), /Coffee Assessoria/, f)
  }
})
test('gerar imagem recusa sem --custo-ok', () => {
  let codigo = 0
  try { execFileSync(py, [join(RAIZ, 'imagem', 'gera_imagem.py'), 'teste', 'x.png'], { stdio: 'pipe' }) } catch (e) { codigo = e.status }
  assert.equal(codigo, 2)
})
