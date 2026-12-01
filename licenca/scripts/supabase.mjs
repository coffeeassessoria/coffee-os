// Acesso administrativo ao Supabase pelos scripts do dono (nunca vai para o cliente).
export const URL_BASE = process.env.SUPABASE_URL?.replace(/\/+$/, '');
const CHAVE = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function exigirAmbiente() {
  if (!URL_BASE || !CHAVE) {
    console.error('Defina SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no terminal antes de rodar (não cole a chave no chat).');
    process.exit(1);
  }
}

export function cabecalhos(extra = {}) {
  const h = { apikey: CHAVE, ...extra };
  if (!CHAVE.startsWith('sb_')) h.authorization = `Bearer ${CHAVE}`;
  return h;
}

export async function rest(caminho, { method = 'GET', corpo, prefer } = {}) {
  const r = await fetch(`${URL_BASE}/rest/v1/${caminho}`, {
    method,
    headers: cabecalhos({ 'content-type': 'application/json', ...(prefer ? { prefer } : {}) }),
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });
  const texto = await r.text();
  if (!r.ok) throw new Error(`${method} ${caminho}: ${r.status} ${texto}`);
  return texto ? JSON.parse(texto) : null;
}
