#!/usr/bin/env node
// Gestão manual de licenças. Uso:
//   node licenca/scripts/licencas.mjs criar <email> [maquinas]
//   node licenca/scripts/licencas.mjs reemitir <email>        (gera chave nova; a antiga deixa de valer)
//   node licenca/scripts/licencas.mjs revogar <email>
//   node licenca/scripts/licencas.mjs liberar-maquinas <email>
//   node licenca/scripts/licencas.mjs listar
import { gerarChave, hashChave } from '../supabase/functions/_shared/chave.js';
import { exigirAmbiente, rest } from './supabase.mjs';

const [cmd, emailBruto, extra] = process.argv.slice(2);
const email = emailBruto?.trim().toLowerCase();
const porEmail = (e) => `licencas?email=eq.${encodeURIComponent(e)}`;

async function principal() {
  if (cmd === 'listar') {
    const linhas = await rest('licencas?select=email,status,origem,email_enviado,criada_em&order=criada_em.desc');
    console.table(linhas);
    return;
  }
  if (!email || !email.includes('@')) throw new Error('Informe o e-mail do cliente.');
  if (cmd === 'criar') {
    const chave = gerarChave();
    const max = Number(extra ?? 2);
    if (!Number.isInteger(max) || max < 1) throw new Error('Número de máquinas inválido.');
    await rest('licencas', { method: 'POST', corpo: { chave_hash: await hashChave(chave), email, max_maquinas: max, origem: 'manual' } });
    console.log(`Licença criada para ${email}: ${chave}`);
  } else if (cmd === 'reemitir') {
    const [l] = await rest(`${porEmail(email)}&status=eq.ativa&order=criada_em.desc&limit=1&select=id`);
    if (!l) throw new Error('Nenhuma licença ativa para esse e-mail.');
    const chave = gerarChave();
    await rest(`licencas?id=eq.${l.id}`, { method: 'PATCH', corpo: { chave_hash: await hashChave(chave), email_enviado: false } });
    console.log(`Chave nova para ${email}: ${chave}`);
  } else if (cmd === 'revogar') {
    const r = await rest(`${porEmail(email)}&status=eq.ativa`, {
      method: 'PATCH', prefer: 'return=representation',
      corpo: { status: 'revogada', revogada_em: new Date().toISOString(), motivo_revogacao: 'manual' },
    });
    console.log(`${r.length} licença(s) revogada(s).`);
  } else if (cmd === 'liberar-maquinas') {
    const ls = await rest(`${porEmail(email)}&select=id`);
    for (const l of ls) await rest(`ativacoes?licenca_id=eq.${l.id}`, { method: 'DELETE' });
    console.log(`Máquinas liberadas em ${ls.length} licença(s).`);
  } else {
    throw new Error('Comando desconhecido. Veja o topo deste arquivo.');
  }
}

exigirAmbiente();
principal().catch((e) => { console.error(e.message); process.exit(1); });
