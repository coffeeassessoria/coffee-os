-- Licenças do Coffee OS. Acesso só pelo service role (edge functions e scripts do dono).

create table public.licencas (
  id uuid primary key default gen_random_uuid(),
  chave_hash text not null unique,
  email text not null,
  status text not null default 'ativa' check (status in ('ativa', 'revogada')),
  max_maquinas int not null default 2 check (max_maquinas > 0),
  origem text not null default 'manual',
  stripe_sessao text unique,
  stripe_pagamento text,
  stripe_assinatura text,
  email_enviado boolean not null default false,
  motivo_revogacao text,
  criada_em timestamptz not null default now(),
  revogada_em timestamptz
);
create index licencas_pagamento_idx on public.licencas (stripe_pagamento);
create index licencas_assinatura_idx on public.licencas (stripe_assinatura);
create index licencas_email_idx on public.licencas (lower(email));

create table public.ativacoes (
  licenca_id uuid not null references public.licencas (id) on delete cascade,
  maquina text not null,
  primeira_vez timestamptz not null default now(),
  ultima_vez timestamptz not null default now(),
  primary key (licenca_id, maquina)
);

create table public.versoes (
  versao text primary key,
  caminho text not null,
  publicada_em timestamptz not null default now()
);

alter table public.licencas enable row level security;
alter table public.ativacoes enable row level security;
alter table public.versoes enable row level security;
revoke all on public.licencas, public.ativacoes, public.versoes from anon, authenticated;

-- Valida a chave e registra a máquina numa única transação (evita passar do limite em pedidos simultâneos).
create function public.ativar_licenca(p_hash text, p_maquina text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  l public.licencas;
  n int;
begin
  select * into l from public.licencas where chave_hash = p_hash for update;
  if not found then
    return jsonb_build_object('ok', false, 'erro', 'CHAVE_INVALIDA');
  end if;
  if l.status <> 'ativa' then
    return jsonb_build_object('ok', false, 'erro', 'CHAVE_REVOGADA');
  end if;
  if exists (select 1 from public.ativacoes where licenca_id = l.id and maquina = p_maquina) then
    update public.ativacoes set ultima_vez = now() where licenca_id = l.id and maquina = p_maquina;
  else
    select count(*) into n from public.ativacoes where licenca_id = l.id;
    if n >= l.max_maquinas then
      return jsonb_build_object('ok', false, 'erro', 'LIMITE_MAQUINAS');
    end if;
    insert into public.ativacoes (licenca_id, maquina) values (l.id, p_maquina);
  end if;
  return jsonb_build_object('ok', true);
end;
$$;
revoke execute on function public.ativar_licenca(text, text) from public, anon, authenticated;

-- Pacotes do plugin (privado) e instaladores (público).
insert into storage.buckets (id, name, public)
values ('releases', 'releases', false), ('publico', 'publico', true)
on conflict (id) do nothing;
