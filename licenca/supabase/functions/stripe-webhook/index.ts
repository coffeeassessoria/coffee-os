// Recebe eventos do Stripe: compra paga cria a licença e envia a chave; reembolso, contestação
// ou assinatura cancelada desativa a licença.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { gerarChave, hashChave } from '../_shared/chave.js';
import { decidirEvento, verificarAssinaturaStripe } from '../_shared/stripe.js';
import { json } from '../_shared/http.js';

const env = (k: string) => Deno.env.get(k) ?? '';
const db = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), { auth: { persistSession: false } });

async function enviarChave(email: string, chave: string): Promise<boolean> {
  const apiKey = env('RESEND_API_KEY');
  const de = env('EMAIL_REMETENTE');
  if (!apiKey || !de) return false;
  const base = `${env('SUPABASE_URL')}/storage/v1/object/public/publico`;
  const html = `<p>Obrigado por comprar o <b>Coffee OS</b>!</p>
<p>Sua chave de licença:</p>
<p style="font-size:18px;font-family:monospace"><b>${chave}</b></p>
<p><b>Para instalar</b>, abra o terminal e cole um comando:</p>
<p>Windows (PowerShell):<br><code>irm ${base}/instalar.ps1 | iex</code></p>
<p>Mac ou Linux (Terminal):<br><code>curl -fsSL ${base}/instalar.sh | sh</code></p>
<p>O instalador vai pedir a chave acima. Ela vale para até 2 computadores. Guarde este e-mail.</p>`;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: de, to: [email], subject: 'Sua chave do Coffee OS', html }),
  });
  if (!r.ok) console.error('resend', r.status, await r.text());
  return r.ok;
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json(405, { erro: 'METODO' });
  const corpo = await req.text();
  if (!(await verificarAssinaturaStripe(corpo, req.headers.get('stripe-signature'), env('STRIPE_WEBHOOK_SECRET')))) {
    return json(400, { erro: 'ASSINATURA' });
  }
  const acao = decidirEvento(JSON.parse(corpo));
  if (!acao) return json(200, { ignorado: true });

  if (acao.tipo === 'revogar') {
    const { error } = await db.from('licencas')
      .update({ status: 'revogada', revogada_em: new Date().toISOString(), motivo_revogacao: acao.motivo })
      .eq(acao.campo, acao.valor).eq('status', 'ativa');
    if (error) return json(500, { erro: error.message });
    return json(200, { revogada: true });
  }

  // criar: idempotente pela sessão do checkout (o Stripe pode reenviar o mesmo evento).
  const { data: existente } = await db.from('licencas').select('id').eq('stripe_sessao', acao.sessao).maybeSingle();
  if (existente) return json(200, { duplicado: true });
  const chave = gerarChave();
  const { data: nova, error } = await db.from('licencas').insert({
    chave_hash: await hashChave(chave), email: acao.email, origem: 'stripe',
    stripe_sessao: acao.sessao, stripe_pagamento: acao.pagamento, stripe_assinatura: acao.assinatura,
  }).select('id').single();
  if (error) {
    if (error.code === '23505') return json(200, { duplicado: true });
    return json(500, { erro: error.message });
  }
  if (await enviarChave(acao.email, chave)) {
    await db.from('licencas').update({ email_enviado: true }).eq('id', nova.id);
  } else {
    console.error('E-mail da chave não enviado; reemita com licenca/scripts/licencas.mjs reemitir', nova.id);
  }
  return json(200, { criada: true });
});
