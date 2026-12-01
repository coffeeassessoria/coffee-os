// Verificação da assinatura do webhook do Stripe (sem SDK) e tradução de eventos em ações.
const enc = (s) => new TextEncoder().encode(s);
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

function iguais(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export async function assinarStripe(corpo, segredo, t) {
  const chave = await crypto.subtle.importKey('raw', enc(segredo), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', chave, enc(`${t}.${corpo}`)));
}

export async function verificarAssinaturaStripe(corpo, cabecalho, segredo, agora = Math.floor(Date.now() / 1000), tolerancia = 300) {
  if (!cabecalho || !segredo) return false;
  let t = null;
  const v1 = [];
  for (const parte of cabecalho.split(',')) {
    const i = parte.indexOf('=');
    const k = parte.slice(0, i).trim();
    const v = parte.slice(i + 1).trim();
    if (k === 't') t = v;
    else if (k === 'v1') v1.push(v);
  }
  if (!t || !/^\d+$/.test(t) || v1.length === 0) return false;
  if (Math.abs(agora - Number(t)) > tolerancia) return false;
  const esperado = await assinarStripe(corpo, segredo, t);
  return v1.some((s) => iguais(s, esperado));
}

const id = (v) => (typeof v === 'string' ? v : v?.id ?? null);

/**
 * Converte um evento do Stripe em ação:
 *  { tipo: 'criar', email, sessao, pagamento, assinatura }
 *  { tipo: 'revogar', campo: 'stripe_pagamento' | 'stripe_assinatura', valor, motivo }
 *  null (evento ignorado)
 */
export function decidirEvento(evento) {
  const o = evento?.data?.object ?? {};
  switch (evento?.type) {
    case 'checkout.session.completed':
    case 'checkout.session.async_payment_succeeded': {
      if (o.payment_status !== 'paid' && o.payment_status !== 'no_payment_required') return null;
      const email = o.customer_details?.email ?? o.customer_email ?? null;
      if (!email || !o.id) return null;
      return { tipo: 'criar', email: email.toLowerCase(), sessao: o.id, pagamento: id(o.payment_intent), assinatura: id(o.subscription) };
    }
    case 'charge.refunded':
      if (!o.refunded || !id(o.payment_intent)) return null; // só reembolso total
      return { tipo: 'revogar', campo: 'stripe_pagamento', valor: id(o.payment_intent), motivo: 'reembolso' };
    case 'charge.dispute.created':
      if (!id(o.payment_intent)) return null;
      return { tipo: 'revogar', campo: 'stripe_pagamento', valor: id(o.payment_intent), motivo: 'contestacao' };
    case 'customer.subscription.deleted':
      if (!o.id) return null;
      return { tipo: 'revogar', campo: 'stripe_assinatura', valor: o.id, motivo: 'assinatura_cancelada' };
    default:
      return null;
  }
}
