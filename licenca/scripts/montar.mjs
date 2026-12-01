#!/usr/bin/env node
// Monta os arquivos para subir na Hostinger. Não envia nada para a internet.
// Uso, na raiz do repositório: node licenca/scripts/montar.mjs [https://coffeeassessoria.com.br/licenca]
// Saída em licenca/dist/:
//   publico/  -> enviar para public_html/licenca/
//   privado/  -> enviar para domains/coffeeassessoria.com.br/coffee-licenca/ (fora do public_html)
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = (process.argv[2] ?? 'https://coffeeassessoria.com.br/licenca').replace(/\/+$/, '');
if (!/^https?:\/\/[^\s'"]+$/.test(base)) throw new Error('Endereço inválido.');
const aqui = dirname(fileURLToPath(import.meta.url));
const lic = join(aqui, '..');
const raiz = join(lic, '..');
const dist = join(lic, 'dist');
const git = (...a) => execFileSync('git', a, { cwd: raiz, encoding: 'utf8' }).trim();

if (git('status', '--porcelain')) console.warn('Aviso: há mudanças sem commit. O pacote leva só o último commit.');
const { version } = JSON.parse(readFileSync(join(raiz, '.claude-plugin', 'plugin.json'), 'utf8'));

rmSync(dist, { recursive: true, force: true });
const pub = join(dist, 'publico');
const priv = join(dist, 'privado');
mkdirSync(join(priv, 'pacotes'), { recursive: true });
cpSync(join(lic, 'hostinger'), pub, { recursive: true, filter: (f) => !f.endsWith('config.exemplo.php') });
cpSync(join(lic, 'hostinger', 'config.exemplo.php'), join(priv, 'config.exemplo.php'));
for (const nome of ['instalar.ps1', 'instalar.sh']) {
  const texto = readFileSync(join(lic, 'instalador', nome), 'utf8').replace('__API__', `${base}/ativar.php`);
  writeFileSync(join(pub, nome), nome.endsWith('.ps1') ? texto.replace(/\r?\n/g, '\r\n') : texto);
}
git('archive', '--format=zip', '-o', join(priv, 'pacotes', `coffee-os-${version}.zip`), 'HEAD', '--', '.', ':(exclude)licenca');
writeFileSync(join(priv, 'pacotes', 'atual.txt'), version + '\n');

console.log(`Coffee OS ${version} montado em licenca/dist/.`);
console.log('  publico/ -> public_html/licenca/');
console.log('  privado/ -> domains/<dominio>/coffee-licenca/ (fora do public_html)');
console.log(`Comandos do cliente:\n  Windows: irm ${base}/instalar.ps1 | iex\n  Mac/Linux: curl -fsSL ${base}/instalar.sh | sh`);
