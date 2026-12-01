// POST { chave, maquina } -> { versao, url } (link temporário do pacote do plugin).
import { createClient } from 'npm:@supabase/supabase-js@2';
import { hashChave, normalizarChave } from '../_shared/chave.js';
import { json } from '../_shared/http.js';

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
  auth: { persistSession: false },
});

const MENSAGENS: Record<string, [number, string]> = {
  CHAVE_INVALIDA: [403, 'Chave não encontrada. Confira se copiou a chave inteira do e-mail de compra.'],
  CHAVE_REVOGADA: [403, 'Esta chave foi desativada (reembolso ou cancelamento). Fale com a Coffee se achar que é um engano.'],
  LIMITE_MAQUINAS: [409, 'Esta chave já foi usada no número máximo de computadores. Fale com a Coffee para liberar outro.'],
};

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json(405, { erro: 'METODO', mensagem: 'Use POST.' });
  let corpo: { chave?: unknown; maquina?: unknown };
  try {
    corpo = await req.json();
  } catch {
    return json(400, { erro: 'PEDIDO_INVALIDO', mensagem: 'Pedido inválido.' });
  }
  const chave = normalizarChave(corpo?.chave);
  const maquina = typeof corpo?.maquina === 'string' ? corpo.maquina : '';
  if (!chave) return json(403, { erro: 'CHAVE_INVALIDA', mensagem: MENSAGENS.CHAVE_INVALIDA[1] });
  if (!/^[A-Za-z0-9-]{8,64}$/.test(maquina)) return json(400, { erro: 'PEDIDO_INVALIDO', mensagem: 'Pedido inválido.' });

  const { data, error } = await db.rpc('ativar_licenca', { p_hash: await hashChave(chave), p_maquina: maquina });
  if (error) {
    console.error('ativar_licenca', error.message);
    return json(500, { erro: 'INTERNO', mensagem: 'Erro no servidor. Tente de novo em alguns minutos.' });
  }
  if (!data?.ok) {
    const [status, mensagem] = MENSAGENS[data?.erro] ?? [403, 'Chave não aceita.'];
    return json(status, { erro: data?.erro, mensagem });
  }

  const { data: v } = await db.from('versoes').select('versao,caminho').order('publicada_em', { ascending: false }).limit(1).maybeSingle();
  if (!v) return json(503, { erro: 'SEM_VERSAO', mensagem: 'Nenhuma versão publicada ainda. Tente mais tarde.' });
  const { data: link, error: e2 } = await db.storage.from('releases').createSignedUrl(v.caminho, 600);
  if (e2 || !link) {
    console.error('signed url', e2?.message);
    return json(500, { erro: 'INTERNO', mensagem: 'Erro no servidor. Tente de novo em alguns minutos.' });
  }
  return json(200, { versao: v.versao, url: link.signedUrl });
});
