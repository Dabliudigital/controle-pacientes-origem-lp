create table leads (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  whatsapp text not null,
  produto text not null default 'controle-pacientes-origem',
  created_at timestamptz not null default now()
);

alter table leads enable row level security;

-- Permite INSERT público (via anon key), bloqueia SELECT/UPDATE/DELETE público.
create policy "public insert leads" on leads for insert to anon with check (true);
