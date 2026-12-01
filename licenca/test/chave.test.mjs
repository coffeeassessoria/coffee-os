import test from 'node:test';
import assert from 'node:assert/strict';
import { gerarChave, hashChave, normalizarChave } from '../supabase/functions/_shared/chave.js';

test('gera chaves no formato e únicas', () => {
  const vistas = new Set();
  for (let i = 0; i < 500; i++) {
    const c = gerarChave();
    assert.equal(normalizarChave(c), c);
    vistas.add(c);
  }
  assert.equal(vistas.size, 500);
});

test('normaliza espaços e minúsculas e rejeita formato errado', () => {
  const c = gerarChave();
  assert.equal(normalizarChave(`  ${c.toLowerCase()} \n`), c);
  assert.equal(normalizarChave('COFFEE-1234'), null);
  assert.equal(normalizarChave('COFFEE-IIII-0000-0000-0000-0000'), null);
  assert.equal(normalizarChave(42), null);
});

test('hash é SHA-256 hexadecimal e estável', async () => {
  assert.equal(await hashChave('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
});
