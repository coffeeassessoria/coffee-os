// Testes do Guia do Coffee OS. Rodar na raiz: node --test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import * as guia from '../scripts/coffee-db.mjs'

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..')
const pastaNova = () => mkdtempSync(join(tmpdir(), 'coffee-guia-'))
const PERFIL = { vende: 'café, pão de queijo e combos da manhã', publico: 'quem trabalha no bairro', meta_mes: 'vender mais combos no café da manhã' }

test('primeira vez: init cria a pasta e o banco, perfil começa vazio', async () => {
  const pasta = pastaNova()
  const r = await guia.init(pasta)
  assert.equal(r.pasta_criada, true)
  assert.ok(existsSync(join(pasta, '_coffee', 'coffee.db')))
  assert.ok(existsSync(join(pasta, '.claude', 'commands', 'post.md')), 'atalho /post na pasta')
  const d = await guia.dia(pasta, '2026-12-01', 9)
  assert.equal(d.primeira_vez, true)
})

test('init não sobrescreve memória que já existe', async () => {
  const pasta = pastaNova()
  await guia.init(pasta)
  writeFileSync(join(pasta, '_coffee', 'negocio.md'), 'meu texto')
  await guia.init(pasta)
  assert.equal(readFileSync(join(pasta, '_coffee', 'negocio.md'), 'utf8'), 'meu texto')
})

test('as 3 respostas ficam salvas em business_profile no SQLite', async () => {
  const pasta = pastaNova()
  await guia.init(pasta)
  for (const [campo, valor] of Object.entries(PERFIL)) await guia.perfilSalvar(pasta, campo, valor)
  const { DatabaseSync } = await import('node:sqlite')
  const db = new DatabaseSync(join(pasta, '_coffee', 'coffee.db'), { readOnly: true })
  const linha = db.prepare('SELECT vende, publico, meta_mes FROM business_profile').all()
  db.close()
  assert.deepEqual(linha.map((l) => ({ ...l })), [PERFIL])
  const p = await guia.perfil(pasta)
  assert.equal(p.completo, true)
  assert.equal((await guia.dia(pasta, '2026-12-01', 9)).primeira_vez, false)
})

test('campo inválido ou resposta vazia não grava', async () => {
  const pasta = pastaNova()
  await assert.rejects(guia.perfilSalvar(pasta, 'senha', 'x'))
  await assert.rejects(guia.perfilSalvar(pasta, 'vende', '   '))
})

test('pedido livre vira o comando certo', () => {
  const casos = [
    ['quero um post para hoje', 'post', '/post oferta do dia: café, pão de queijo e combos da manhã'],
    ['quero vender o combo da semana', 'zap', '/zap combo da semana'],
    ['quero planejar mês', 'planejamento', `/planejamento ${PERFIL.vende} + ${PERFIL.publico} + ${PERFIL.meta_mes}`],
    ['faz um carrossel 5 motivos para tomar café da manhã aqui', 'carrossel', '/carrossel 5 motivos para tomar café da manhã aqui'],
    ['quero anunciar o lançamento do novo bolo de cenoura', 'campanha-ads', '/campanha-ads lançamento do novo bolo de cenoura'],
    ['quero um reels dos bastidores da cafeteria', 'reels', '/reels dos bastidores da cafeteria'],
    ['legenda pra foto do latte art', 'legenda', '/legenda foto do latte art'],
    ['manda no zap a promoção do combo', 'zap', null],
    ['post da promoção do combo', 'post', '/post promoção do combo'],
    ['travei', 'ajuda', '/ajuda'],
    ['bom dia', 'abrir', '/abrir'],
  ]
  for (const [frase, id, comando] of casos) {
    const r = guia.sugerir(frase, PERFIL)
    assert.equal(r.id, id, frase)
    if (comando) assert.equal(r.comando, comando, frase)
  }
})

test('resposta do Guia segue o exemplo e sempre pergunta antes de gerar', () => {
  const r = guia.sugerir('quero vender o combo da semana', PERFIL)
  assert.equal(r.resposta, 'Entendi, vou usar /zap + combo da semana. Posso gerar arte + legenda + zap agora?')
  for (const c of guia.CATALOGO.comandos) assert.match(c.pergunta, /^(Posso|Quer)/, c.id)
  const nada = guia.sugerir('asdfgh', PERFIL)
  assert.equal(nada.id, null)
  assert.match(nada.resposta, /Travou\? Digite \/ajuda para ver os 8 comandos\./)
})

test('/abrir: rotina de segunda a sábado com o comando de cada dia', async () => {
  const pasta = pastaNova()
  const esperado = { '2026-11-30': '/planejamento', '2026-12-01': '/post', '2026-12-02': '/carrossel', '2026-12-03': '/campanha-ads', '2026-12-04': null, '2026-12-05': '/zap' }
  for (const [data, cmd] of Object.entries(esperado)) {
    const d = await guia.dia(pasta, data, 9)
    assert.equal(d.rotina_hoje.sugestao, cmd, data)
    assert.equal(d.semana.length, 6)
    assert.equal(d.semana.filter((s) => s.hoje).length, 1)
  }
  const sexta = await guia.dia(pasta, '2026-12-04', 9)
  assert.ok(sexta.resumo_semana, 'sexta mostra resumo')
})

test('/abrir conta posts de hoje e ofertas que vencem amanhã a partir dos dados reais', async () => {
  const pasta = pastaNova()
  await guia.agendaImportar(pasta, [
    { data: '2026-12-01', tipo: 'post', titulo: 'combo da manhã', comando: '/post combo da manhã' },
    { data: '2026-12-01', tipo: 'carrossel', titulo: '5 motivos', comando: '/carrossel 5 motivos' },
    { data: '2026-12-02', tipo: 'post', titulo: 'outro dia' },
    { data: 'errada', tipo: 'post', titulo: 'ignorar' },
  ])
  await guia.ofertaAdd(pasta, 'combo da semana', '2026-12-02')
  const d = await guia.dia(pasta, '2026-12-01', 9)
  assert.equal(d.mensagem, 'Bom dia! Hoje você tem 2 posts para fazer e 1 oferta que vence amanhã. Quer que eu gere?')
  await guia.agendaFeito(pasta, d.posts_hoje[0].id)
  const depois = await guia.dia(pasta, '2026-12-01', 15)
  assert.equal(depois.mensagem, 'Boa tarde! Hoje você tem 1 post para fazer e 1 oferta que vence amanhã. Quer que eu gere?')
  const vazio = await guia.dia(pastaNova(), '2026-12-01', 9)
  assert.equal(vazio.mensagem, 'Bom dia! Hoje é terça: post do dia. Quer que eu monte o /post?')
})

test('resumo de sexta conta só o que foi gerado na semana', async () => {
  const pasta = pastaNova()
  await guia.historicoAdd(pasta, '/coffee:post', 'combo', 'entregas/x', '2026-12-01')
  await guia.historicoAdd(pasta, 'post', 'bolo', '', '2026-12-02')
  await guia.historicoAdd(pasta, 'zap', 'combo', '', '2026-11-20')
  const d = await guia.dia(pasta, '2026-12-04', 9)
  assert.deepEqual(d.resumo_semana.gerados.map((g) => ({ ...g })), [{ comando: 'post', total: 2 }])
})

test('CLI responde em JSON na pasta do negócio', () => {
  const pasta = pastaNova()
  const rodar = (...a) => JSON.parse(spawnSync(process.execPath, ['--no-warnings', join(RAIZ, 'scripts', 'coffee-db.mjs'), ...a], { cwd: pasta, encoding: 'utf8' }).stdout)
  assert.equal(rodar('init').ok, true)
  assert.equal(rodar('perfil-salvar', 'vende', 'café').vende, 'café')
  assert.equal(rodar('sugerir', 'quero', 'um', 'post', 'para', 'hoje').comando, '/post oferta do dia: café')
  assert.ok(rodar('acao-que-nao-existe').erro)
})

test('cada comando do catálogo tem skill, atalho na pasta e exemplo no guia', () => {
  const guiaMd = readFileSync(join(RAIZ, 'comandos', 'guia.md'), 'utf8')
  const ajudaMd = readFileSync(join(RAIZ, 'skills', 'ajuda', 'SKILL.md'), 'utf8')
  assert.equal(guia.CATALOGO.comandos.length, 8)
  for (const c of [...guia.CATALOGO.comandos, { id: 'ajuda' }]) {
    const skill = join(RAIZ, 'skills', c.id, 'SKILL.md')
    assert.ok(existsSync(skill), `skill ${c.id}`)
    assert.match(readFileSync(skill, 'utf8').replaceAll('\r\n', '\n'), new RegExp(`^---\\nname: ${c.id}\\n`), `frontmatter ${c.id}`)
    assert.ok(existsSync(join(RAIZ, 'templates', 'workspace', '.claude', 'commands', `${c.id}.md`)), `atalho ${c.id}`)
    if (c.exemplo) {
      assert.ok(guiaMd.includes(c.exemplo), `exemplo de ${c.id} no guia.md`)
      assert.ok(ajudaMd.includes(c.exemplo), `exemplo de ${c.id} no /ajuda`)
    }
  }
})

test('nenhum texto do plugin usa travessão longo', () => {
  const ruins = []
  const varrer = (dir) => {
    for (const nome of readdirSync(dir)) {
      if (['.git', 'node_modules', '__pycache__'].includes(nome)) continue
      const p = join(dir, nome)
      if (statSync(p).isDirectory()) varrer(p)
      else if (/\.(md|mjs|json|html|py)$/.test(nome) && readFileSync(p, 'utf8').includes(String.fromCharCode(0x2014))) ruins.push(p)
    }
  }
  varrer(RAIZ)
  assert.deepEqual(ruins, [])
})
