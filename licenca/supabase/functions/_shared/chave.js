// Chaves de licença: COFFEE-XXXX-XXXX-XXXX-XXXX-XXXX (alfabeto Crockford, 100 bits aleatórios).
// Só o hash SHA-256 fica no banco; a chave em texto vai apenas para o e-mail do cliente.
const ALFABETO = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const FORMATO = /^COFFEE(-[0-9A-HJKMNP-TV-Z]{4}){5}$/;

export function gerarChave() {
  const bytes = crypto.getRandomValues(new Uint8Array(20));
  let s = '';
  for (const b of bytes) s += ALFABETO[b & 31];
  return 'COFFEE-' + s.match(/.{4}/g).join('-');
}

/** Devolve a chave padronizada ou null se o formato não bate. */
export function normalizarChave(valor) {
  if (typeof valor !== 'string') return null;
  const c = valor.replace(/\s+/g, '').toUpperCase();
  return FORMATO.test(c) ? c : null;
}

export async function hashChave(chave) {
  const dig = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(chave));
  return [...new Uint8Array(dig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
