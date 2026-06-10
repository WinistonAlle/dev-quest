import { SupabaseClient } from '@supabase/supabase-js';
import { completeHabit, completeTodo } from '@/lib/game/completion';

const today = new Date().toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

interface MockCall { table: string; method: string; payload?: unknown }

interface MockOptions {
  insertError?: { code: string; message: string } | null;
  updateError?: { code: string; message: string } | null;
  profileData?: Record<string, unknown> | null;
}

function createMockSupabase(opts: MockOptions = {}) {
  const calls: MockCall[] = [];
  const from = (table: string) => ({
    insert: (payload: unknown) => {
      calls.push({ table, method: 'insert', payload });
      return Promise.resolve({ error: opts.insertError ?? null });
    },
    update: (payload: unknown) => ({
      eq: () => {
        calls.push({ table, method: 'update', payload });
        return Promise.resolve({ error: opts.updateError ?? null });
      },
    }),
    select: () => ({
      eq: () => ({
        single: () => {
          calls.push({ table, method: 'select' });
          return Promise.resolve({ data: opts.profileData ?? null, error: null });
        },
      }),
    }),
  });
  return { supabase: { from } as unknown as SupabaseClient, calls };
}

const baseProfile = { xp: 0, coins: 0, streak_days: 0, last_completion_date: null };

function updatePayload(calls: MockCall[], table: string): Record<string, unknown> {
  const call = calls.find(c => c.table === table && c.method === 'update');
  expect(call).toBeDefined();
  return call!.payload as Record<string, unknown>;
}

describe('completeHabit', () => {
  it('preserva longest_streak quando o recorde é maior que o streak novo', async () => {
    const { supabase, calls } = createMockSupabase({ profileData: { ...baseProfile } });
    await completeHabit(supabase, 'u1', 'h1', 'medium', 2, 30, yesterday);
    const habits = updatePayload(calls, 'habits');
    expect(habits.current_streak).toBe(3);
    expect(habits.longest_streak).toBe(30);
  });

  it('atualiza longest_streak quando o streak novo passa o recorde', async () => {
    const { supabase, calls } = createMockSupabase({ profileData: { ...baseProfile } });
    await completeHabit(supabase, 'u1', 'h1', 'medium', 2, 2, yesterday);
    expect(updatePayload(calls, 'habits').longest_streak).toBe(3);
  });

  it('retorna alreadyDoneToday sem premiar quando o INSERT viola a unique constraint', async () => {
    const { supabase, calls } = createMockSupabase({
      insertError: { code: '23505', message: 'duplicate key' },
    });
    const result = await completeHabit(supabase, 'u1', 'h1', 'medium', 5, 5, yesterday);
    expect(result.alreadyDoneToday).toBe(true);
    expect(result.reward.coins).toBe(0);
    expect(calls.filter(c => c.method === 'update')).toHaveLength(0);
  });

  it('lança erro quando o INSERT falha por outro motivo', async () => {
    const { supabase } = createMockSupabase({
      insertError: { code: '42501', message: 'permission denied' },
    });
    await expect(completeHabit(supabase, 'u1', 'h1', 'medium', 0, 0, null))
      .rejects.toThrow('permission denied');
  });

  it('atualiza profiles.level a partir do novo XP', async () => {
    // hábito medium = 30 XP; 95 + 30 = 125 XP => nível 2 (limiar: 100)
    const { supabase, calls } = createMockSupabase({
      profileData: { ...baseProfile, xp: 95 },
    });
    await completeHabit(supabase, 'u1', 'h1', 'medium', 0, 0, null);
    const profiles = updatePayload(calls, 'profiles');
    expect(profiles.xp).toBe(125);
    expect(profiles.level).toBe(2);
  });

  it('calcula o streak global do perfil, não copia o streak do hábito', async () => {
    // hábito novo (streak vira 1), mas o perfil tem streak global 10 com atividade ontem => 11
    const { supabase, calls } = createMockSupabase({
      profileData: { ...baseProfile, streak_days: 10, last_completion_date: yesterday },
    });
    await completeHabit(supabase, 'u1', 'h1', 'easy', 0, 0, null);
    expect(updatePayload(calls, 'profiles').streak_days).toBe(11);
  });

  it('mantém o streak global quando já houve atividade hoje', async () => {
    const { supabase, calls } = createMockSupabase({
      profileData: { ...baseProfile, streak_days: 10, last_completion_date: today },
    });
    await completeHabit(supabase, 'u1', 'h1', 'easy', 0, 0, null);
    expect(updatePayload(calls, 'profiles').streak_days).toBe(10);
  });
});

describe('completeTodo', () => {
  it('lança erro quando o UPDATE do todo falha', async () => {
    const { supabase } = createMockSupabase({
      updateError: { code: '42501', message: 'permission denied' },
    });
    await expect(completeTodo(supabase, 'u1', 't1', 'easy')).rejects.toThrow('permission denied');
  });

  it('atualiza profiles.level a partir do novo XP', async () => {
    // todo medium = 50 XP; 95 + 50 = 145 => nível 2
    const { supabase, calls } = createMockSupabase({
      profileData: { ...baseProfile, xp: 95 },
    });
    await completeTodo(supabase, 'u1', 't1', 'medium');
    const profiles = updatePayload(calls, 'profiles');
    expect(profiles.xp).toBe(145);
    expect(profiles.level).toBe(2);
  });
});
