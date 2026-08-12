-- 005_onboarding_funnel.sql
-- Respostas do questionário de onboarding (8 perguntas).
-- onboarding_goals e onboarding_dev_level já existem desde 001.

alter table public.profiles
  add column if not exists onboarding_blocker text
    constraint profiles_onboarding_blocker_check
    check (onboarding_blocker in ('quit_week1', 'forget', 'weekend', 'no_progress')),

  add column if not exists onboarding_duration text
    constraint profiles_onboarding_duration_check
    check (onboarding_duration in ('weeks', 'months', 'over_year', 'always')),

  add column if not exists onboarding_abandoned text
    constraint profiles_onboarding_abandoned_check
    check (onboarding_abandoned in ('none', 'one_two', 'three_plus', 'lost_count')),

  add column if not exists onboarding_costs text[] default '{}',

  add column if not exists onboarding_daily_minutes integer
    constraint profiles_onboarding_daily_minutes_check
    check (onboarding_daily_minutes in (5, 15, 30, 60)),

  add column if not exists onboarding_goal_90d text
    constraint profiles_onboarding_goal_90d_check
    check (onboarding_goal_90d in ('consistent', 'finished_project', 'ready_for_role', 'self_care')),

  -- passo alcançado no funil (0 = não começou, 8 = respondeu tudo).
  -- É o que responde "em qual pergunta as pessoas desistem".
  add column if not exists onboarding_step integer not null default 0
    constraint profiles_onboarding_step_check
    check (onboarding_step between 0 and 8);
