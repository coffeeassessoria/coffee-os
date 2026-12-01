import test from 'node:test';
import assert from 'node:assert/strict';
import { assinarStripe, decidirEvento, verificarAssinaturaStripe } from '../supabase/functions/_shared/stripe.js';

const SEGREDO = 'whsec_teste';
const corpo = '{"id":"evt_1"}';

test('aceita assinatura válida e recusa adulterada, vencida ou ausente', async () => {
  const t = 1_800_000_000;
  const v1 = await assinarStripe(corpo, SEGREDO, t);
  assert.ok(await verificarAssinaturaStripe(corpo, `t=${t},v1=${v1}`, SEGREDO, t + 10));
  assert.ok(await verificarAssinaturaStripe(corpo, `t=${t},v1=00,v1=${v1}`, SEGREDO, t));
  assert.equal(await verificarAssinaturaStripe(corpo + ' ', `t=${t},v1=${v1}`, SEGREDO, t), false);
  assert.equal(await verificarAssinaturaStripe(corpo, `t=${t},v1=${v1}`, 'outro', t), false);
  assert.equal(await verificarAssinaturaStripe(corpo, `t=${t},v1=${v1}`, SEGREDO, t + 301), false);
  assert.equal(await verificarAssinaturaStripe(corpo, null, SEGREDO, t), false);
  assert.equal(await verificarAssinaturaStripe(corpo, `t=${t},v1=${v1}`, '', t), false);
});

const ev = (type, object) => ({ type, data: { object } });

test('compra paga cria licença com e-mail em minúsculas', () => {
  const a = decidirEvento(ev('checkout.session.completed', {
    id: 'cs_1', payment_status: 'paid', customer_details: { email: 'Cliente@Ex.com' }, payment_intent: 'pi_1', subscription: null,
  }));
  assert.deepEqual(a, { tipo: 'criar', email: 'cliente@ex.com', sessao: 'cs_1', pagamento: 'pi_1', assinatura: null });
});

test('boleto pendente não cria; pagamento assíncrono confirmado cria', () => {
  const s = { id: 'cs_2', payment_status: 'unpaid', customer_details: { email: 'a@b.c' } };
  assert.equal(decidirEvento(ev('checkout.session.completed', s)), null);
  assert.equal(decidirEvento(ev('checkout.session.async_payment_succeeded', { ...s, payment_status: 'paid' })).tipo, 'criar');
});

test('reembolso total, contestação e cancelamento revogam', () => {
  assert.equal(decidirEvento(ev('charge.refunded', { refunded: false, payment_intent: 'pi_1' })), null);
  assert.deepEqual(decidirEvento(ev('charge.refunded', { refunded: true, payment_intent: 'pi_1' })),
    { tipo: 'revogar', campo: 'stripe_pagamento', valor: 'pi_1', motivo: 'reembolso' });
  assert.equal(decidirEvento(ev('charge.dispute.created', { payment_intent: 'pi_2' })).valor, 'pi_2');
  assert.deepEqual(decidirEvento(ev('customer.subscription.deleted', { id: 'sub_1' })),
    { tipo: 'revogar', campo: 'stripe_assinatura', valor: 'sub_1', motivo: 'assinatura_cancelada' });
  assert.equal(decidirEvento(ev('invoice.paid', {})), null);
});
