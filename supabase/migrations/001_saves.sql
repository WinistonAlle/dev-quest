-- habit.exe: um save por pessoa. Substitui o esquema antigo de nove tabelas,
-- que nunca chegou a ser aplicado em banco nenhum.
create table public.saves (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null check (pg_column_size(data) < 1000000),
  updated_at timestamptz not null default now()
);
alter table public.saves enable row level security;
create policy "le o proprio save" on public.saves for select to authenticated using ((select auth.uid()) = user_id);
create policy "cria o proprio save" on public.saves for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "atualiza o proprio save" on public.saves for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
grant select, insert, update on public.saves to authenticated;
