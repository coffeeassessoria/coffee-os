#!/usr/bin/env node
// Publica a versão atual (último commit) do plugin para os clientes com licença e os instaladores.
// Uso, na raiz do repositório: node licenca/scripts/publicar.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { URL_BASE, cabecalhos, exigirAmbiente, rest } from './supabase.mjs';

exigirAmbiente();
const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, '..', '..');
const git = (...a) => execFileSync('git', a, { cwd: raiz, encoding: 'utf8' }).trim();

if (git('status', '--porcelain')) console.warn('Aviso: há mudanças sem commit. Só o último commit será publicado.');
const { version } = JSON.parse(readFileSync(join(raiz, '.claude-plugin', 'plugin.json'), 'utf8'));
const caminho = `coffee-os-${version}.zip`;

async function enviar(bucket, nome, dados, tipo) {
  const r = await fetch(`${URL_BASE}/storage/v1/object/${bucket}/${nome}`, {
    method: 'POST',
    headers: cabecalhos({ 'content-type': tipo, 'x-upsert': 'true', 'cache-control': 'max-age=60' }),
    body: dados,
  });
  if (!r.ok) throw new Error(`upload ${bucket}/${nome}: ${r.status} ${await r.text()}`);
}

const tmp = mkdtempSync(join(tmpdir(), 'coffee-os-'));
try {
  const zip = join(tmp, caminho);
  git('archive', '--format=zip', '-o', zip, 'HEAD', '--', '.', ':(exclude)licenca');
  await enviar('releases', caminho, readFileSync(zip), 'application/zip');
  await rest('versoes', {
    method: 'POST', prefer: 'resolution=merge-duplicates',
    corpo: { versao: version, caminho, publicada_em: new Date().toISOString() },
  });
  const api = `${URL_BASE}/functions/v1/licenca`;
  for (const [nome, tipo] of [['instalar.ps1', 'text/plain; charset=utf-8'], ['instalar.sh', 'text/plain; charset=utf-8']]) {
    const texto = readFileSync(join(aqui, '..', 'instalador', nome), 'utf8').replace('__API__', api);
    await enviar('publico', nome, texto, tipo);
  }
  console.log(`Coffee OS ${version} publicado. Instaladores:`);
  console.log(`  Windows: irm ${URL_BASE}/storage/v1/object/public/publico/instalar.ps1 | iex`);
  console.log(`  Mac/Linux: curl -fsSL ${URL_BASE}/storage/v1/object/public/publico/instalar.sh | sh`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
