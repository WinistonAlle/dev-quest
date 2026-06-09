-- Habilitar extensão para UUIDs
create extension if not exists "pgcrypto";

-- Perfis de usuário
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique,
  level integer default 1 not null,
  xp integer default 0 not null,
  coins integer default 0 not null,
  streak_days integer default 0 not null,
  last_completion_date date,
  onboarding_goals text[] default '{}',
  onboarding_dev_level text check (onboarding_dev_level in ('junior', 'mid_senior', 'freelancer', 'student')),
  onboarding_completed boolean default false,
  is_plus boolean default false not null,
  created_at timestamptz default now() not null
);

-- Hábitos recorrentes
create table habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade not null,
  name text not null,
  frequency text check (frequency in ('daily', 'weekly')) not null,
  difficulty text check (difficulty in ('easy', 'medium', 'hard')) not null,
  current_streak integer default 0 not null,
  longest_streak integer default 0 not null,
  is_active boolean default true not null,
  created_at timestamptz default now() not null
);

-- To-dos avulsos
create table todos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade not null,
  name text not null,
  difficulty text check (difficulty in ('easy', 'medium', 'hard')) not null,
  is_completed boolean default false not null,
  completed_at timestamptz,
  created_at timestamptz default now() not null
);

-- Registro de conclusões de hábitos (um por dia)
create table habit_completions (
  id uuid primary key default gen_random_uuid(),
  habit_id uuid references habits(id) on delete cascade not null,
  user_id uuid references profiles(id) on delete cascade not null,
  completed_date date default current_date not null,
  coins_earned integer not null,
  xp_earned integer not null,
  streak_bonus boolean default false not null,
  created_at timestamptz default now() not null,
  unique(habit_id, completed_date)
);

-- Catálogo de itens (avatar + setup)
create table items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slot text not null check (slot in (
    'monitor', 'keyboard', 'chair', 'desk', 'environment', 'peripherals',
    'skin_tone', 'hair', 'outfit', 'accessory'
  )),
  item_type text not null check (item_type in ('avatar', 'setup')),
  price_coins integer not null,
  required_level integer default 1 not null,
  is_plus boolean default false not null,
  asset_key text not null,
  sort_order integer default 0 not null,
  created_at timestamptz default now() not null
);

-- Inventário do usuário
create table user_items (
  user_id uuid references profiles(id) on delete cascade not null,
  item_id uuid references items(id) not null,
  acquired_at timestamptz default now() not null,
  primary key(user_id, item_id)
);

-- Itens equipados por slot
create table equipped_items (
  user_id uuid references profiles(id) on delete cascade not null,
  slot text not null,
  item_id uuid references items(id) not null,
  primary key(user_id, slot)
);

-- Definição das conquistas
create table achievements (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  name text not null,
  description text not null,
  badge_asset_key text not null
);

-- Conquistas desbloqueadas pelo usuário
create table user_achievements (
  user_id uuid references profiles(id) on delete cascade not null,
  achievement_id uuid references achievements(id) not null,
  unlocked_at timestamptz default now() not null,
  primary key(user_id, achievement_id)
);

-- RLS: habilitar em todas as tabelas
alter table profiles enable row level security;
alter table habits enable row level security;
alter table todos enable row level security;
alter table habit_completions enable row level security;
alter table items enable row level security;
alter table user_items enable row level security;
alter table equipped_items enable row level security;
alter table achievements enable row level security;
alter table user_achievements enable row level security;

-- Policies: profiles
create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

-- Policies: habits
create policy "Users manage own habits" on habits for all using (auth.uid() = user_id);

-- Policies: todos
create policy "Users manage own todos" on todos for all using (auth.uid() = user_id);

-- Policies: habit_completions
create policy "Users manage own completions" on habit_completions for all using (auth.uid() = user_id);

-- Policies: items (catálogo público)
create policy "Anyone can view items" on items for select using (true);

-- Policies: user_items
create policy "Users manage own inventory" on user_items for all using (auth.uid() = user_id);

-- Policies: equipped_items
create policy "Users manage own equipment" on equipped_items for all using (auth.uid() = user_id);

-- Policies: achievements (catálogo público)
create policy "Anyone can view achievements" on achievements for select using (true);

-- Policies: user_achievements
create policy "Users manage own achievements" on user_achievements for all using (auth.uid() = user_id);

-- Trigger: criar profile automaticamente após signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id)
  values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- Seed: conquistas
insert into achievements (key, name, description, badge_asset_key) values
  ('first_commit', 'Primeiro Commit', 'Complete seu primeiro hábito', 'badge_first_commit'),
  ('code_streak', 'Code Streak', 'Mantenha um streak de 7 dias', 'badge_code_streak'),
  ('senior_dev', 'Senior Dev', 'Alcance o nível 10', 'badge_senior_dev'),
  ('no_days_off', 'No Days Off', 'Mantenha um streak de 30 dias', 'badge_no_days_off'),
  ('big_brain', 'Big Brain', 'Complete 100 to-dos', 'badge_big_brain'),
  ('setup_master', 'Setup Master', 'Compre um item de cada categoria', 'badge_setup_master'),
  ('early_adopter', 'Early Adopter', 'Um dos primeiros 500 usuários', 'badge_early_adopter'),
  ('dark_mode_gang', 'Dark Mode Gang', 'Ative um tema exclusivo', 'badge_dark_mode_gang'),
  ('full_stack', 'Full Stack', 'Hábitos ativos em 3 categorias diferentes', 'badge_full_stack');
