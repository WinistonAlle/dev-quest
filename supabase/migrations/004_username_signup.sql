-- 004_username_signup.sql
-- profiles.username existia desde a 001 (unique, e no tipo TS), mas nada nunca
-- escrevia: o trigger de signup só inseria o id. Esta migration faz o cadastro
-- de fato gravar o username e permite checar disponibilidade antes de submeter.

-- 1) Formato do username: minúsculas, números e _, de 3 a 20 caracteres.
--    Não é NOT NULL — contas criadas antes desta migration seguem sem username.
alter table profiles drop constraint if exists profiles_username_format;
alter table profiles add constraint profiles_username_format
  check (username is null or username ~ '^[a-z0-9_]{3,20}$');

-- 2) O trigger passa a copiar o username vindo do metadata do signup.
--    Assim funciona mesmo quando o e-mail exige confirmação e não há sessão
--    logo após o cadastro (nesse caso um update via RLS seria bloqueado).
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id, username)
  values (new.id, nullif(lower(new.raw_user_meta_data->>'username'), ''));
  return new;
end;
$$ language plpgsql security definer;

-- 3) Checagem de disponibilidade.
--    A policy de select em profiles só expõe a própria linha, então um cliente
--    anônimo não consegue consultar. Esta função é security definer e devolve
--    apenas um booleano — não vaza nenhum dado de perfil.
create or replace function username_available(candidate text)
returns boolean as $$
  select
    candidate ~ '^[a-z0-9_]{3,20}$'
    and not exists (select 1 from profiles where username = lower(candidate));
$$ language sql security definer stable;

revoke all on function username_available(text) from public;
grant execute on function username_available(text) to anon, authenticated;
