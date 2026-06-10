# Dev Quest — Plan 2: Core Loop

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implementar o loop central do jogo — hábitos recorrentes, to-dos avulsos, sistema de coins/XP/streaks e tela principal com avatar placeholder e stats.

**Architecture:** Tabs no bottom navigator (Home | Habits | Todos). Hooks de dados isolados (useProfile, useHabits, useTodos) fazem as queries Supabase e encapsulam a lógica de estado. Lógica pura de game (streak, level-up) fica em funções testáveis em lib/game/. Quando o usuário completa uma tarefa, o cliente executa 3 queries sequenciais (habit_completions insert → habits update → profiles update) — simples e correto para o MVP.

**Tech Stack:** Expo Router Tabs, @expo/vector-icons (Ionicons), Supabase JS v2, React hooks, Jest + ts-jest (game logic), TypeScript

---

## Mapa de Arquivos

```
app/(app)/
  _layout.tsx              # MODIFY: Slot → Tabs com 3 abas
  index.tsx                # MODIFY: placeholder → tela real (avatar + stats + resumo do dia)
  habits.tsx               # CREATE: lista de hábitos + criar/completar/deletar
  todos.tsx                # CREATE: lista de to-dos + criar/completar/deletar

components/
  game/
    StatsBar.tsx           # CREATE: nível + barra XP + coins + streak
    AvatarPlaceholder.tsx  # CREATE: caixa pixel art placeholder (Plan 3 substitui)
    RewardToast.tsx        # CREATE: toast "+20 coins +30 XP" ao completar
  habits/
    HabitCard.tsx          # CREATE: card de hábito com streak, dificuldade, check
    CreateHabitModal.tsx   # CREATE: modal para criar hábito
  todos/
    TodoCard.tsx           # CREATE: card de to-do com dificuldade, check
    CreateTodoModal.tsx    # CREATE: modal para criar to-do

lib/
  game/
    streak.ts              # CREATE: calculateNewStreak (pura, testável)
    levelup.ts             # CREATE: calculateLevel (pura, testável)
    completion.ts          # CREATE: completeHabit / completeTodo (Supabase calls)
  hooks/
    useProfile.ts          # CREATE: fetch + subscribe profile
    useHabits.ts           # CREATE: fetch + create + complete + delete habits
    useTodos.ts            # CREATE: fetch + create + complete + delete todos

__tests__/lib/game/
  streak.test.ts           # CREATE: testes de streak
  levelup.test.ts          # CREATE: testes de level-up
```

---

## Task 1: Tab navigation

**Files:**
- Modify: `app/(app)/_layout.tsx`

- [ ] **Step 1: Verificar a versão atual do arquivo**

```bash
cat /Users/winistonalle/Desktop/projetos/pessoal/dev-quest/app/\(app\)/_layout.tsx
```

- [ ] **Step 2: Substituir conteúdo por layout com Tabs**

```tsx
import { Tabs } from 'expo-router';
import { Redirect } from 'expo-router';
import { useAuth } from '@/lib/auth/AuthContext';
import { View, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AppLayout() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#1a1a2e' }}>
        <ActivityIndicator color="#ffd700" />
      </View>
    );
  }

  if (!session) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#16213e',
          borderTopColor: '#0f3460',
          borderTopWidth: 2,
          height: 60,
        },
        tabBarActiveTintColor: '#ffd700',
        tabBarInactiveTintColor: '#888888',
        tabBarLabelStyle: {
          fontFamily: 'PressStart2P_400Regular',
          fontSize: 7,
          marginBottom: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'HOME',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="habits"
        options={{
          title: 'HABITS',
          tabBarIcon: ({ color }) => <Ionicons name="repeat" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="todos"
        options={{
          title: 'TASKS',
          tabBarIcon: ({ color }) => <Ionicons name="checkmark-done" size={20} color={color} />,
        }}
      />
    </Tabs>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add app/\(app\)/_layout.tsx
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: add bottom tab navigation (home, habits, todos)"
```

---

## Task 2: Streak logic (TDD)

**Files:**
- Create: `lib/game/streak.ts`
- Create: `__tests__/lib/game/streak.test.ts`

- [ ] **Step 1: Escrever os testes**

Crie `__tests__/lib/game/streak.test.ts`:

```ts
import { calculateNewStreak } from '@/lib/game/streak';

describe('calculateNewStreak', () => {
  const TODAY = '2026-06-09';
  const YESTERDAY = '2026-06-08';
  const TWO_DAYS_AGO = '2026-06-07';

  it('returns streak 1 on first ever completion (null lastDate)', () => {
    const result = calculateNewStreak(null, TODAY, 0);
    expect(result.newStreak).toBe(1);
    expect(result.alreadyDoneToday).toBe(false);
  });

  it('increments streak when completing day after last completion', () => {
    const result = calculateNewStreak(YESTERDAY, TODAY, 5);
    expect(result.newStreak).toBe(6);
    expect(result.alreadyDoneToday).toBe(false);
  });

  it('returns alreadyDoneToday true when completing same day again', () => {
    const result = calculateNewStreak(TODAY, TODAY, 3);
    expect(result.alreadyDoneToday).toBe(true);
    expect(result.newStreak).toBe(3);
  });

  it('resets streak to 1 when gap is more than 1 day', () => {
    const result = calculateNewStreak(TWO_DAYS_AGO, TODAY, 10);
    expect(result.newStreak).toBe(1);
    expect(result.alreadyDoneToday).toBe(false);
  });

  it('flags streakBonusDay when new streak is a multiple of 7', () => {
    const result = calculateNewStreak(YESTERDAY, TODAY, 6);
    expect(result.newStreak).toBe(7);
    expect(result.streakBonusDay).toBe(true);
  });

  it('does not flag streakBonusDay when new streak is not a multiple of 7', () => {
    const result = calculateNewStreak(YESTERDAY, TODAY, 3);
    expect(result.newStreak).toBe(4);
    expect(result.streakBonusDay).toBe(false);
  });
});
```

- [ ] **Step 2: Confirmar que o teste falha**

```bash
cd /Users/winistonalle/Desktop/projetos/pessoal/dev-quest
npx jest --config jest.game.config.js __tests__/lib/game/streak.test.ts --verbose 2>&1 | tail -10
```

Esperado: FAIL — "Cannot find module '@/lib/game/streak'"

- [ ] **Step 3: Implementar `lib/game/streak.ts`**

```ts
interface StreakResult {
  newStreak: number;
  alreadyDoneToday: boolean;
  streakBonusDay: boolean;
}

export function calculateNewStreak(
  lastCompletionDate: string | null,
  today: string,
  currentStreak: number
): StreakResult {
  if (lastCompletionDate === today) {
    return { newStreak: currentStreak, alreadyDoneToday: true, streakBonusDay: false };
  }

  let newStreak: number;
  if (lastCompletionDate === null) {
    newStreak = 1;
  } else {
    const last = new Date(lastCompletionDate);
    const now = new Date(today);
    const diffDays = Math.round((now.getTime() - last.getTime()) / 86400000);
    newStreak = diffDays === 1 ? currentStreak + 1 : 1;
  }

  return {
    newStreak,
    alreadyDoneToday: false,
    streakBonusDay: newStreak > 0 && newStreak % 7 === 0,
  };
}
```

- [ ] **Step 4: Confirmar que os testes passam**

```bash
cd /Users/winistonalle/Desktop/projetos/pessoal/dev-quest
npx jest --config jest.game.config.js __tests__/lib/game/streak.test.ts --verbose 2>&1 | tail -15
```

Esperado: 6 testes PASS

- [ ] **Step 5: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add lib/game/streak.ts __tests__/lib/game/streak.test.ts
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: add streak calculation logic (TDD)"
```

---

## Task 3: Level-up logic (TDD)

**Files:**
- Create: `lib/game/levelup.ts`
- Create: `__tests__/lib/game/levelup.test.ts`

- [ ] **Step 1: Escrever os testes**

Crie `__tests__/lib/game/levelup.test.ts`:

```ts
import { calculateLevel } from '@/lib/game/levelup';

describe('calculateLevel', () => {
  it('returns level 1 at 0 XP', () => {
    expect(calculateLevel(0)).toBe(1);
  });

  it('returns level 1 just before level-up threshold', () => {
    expect(calculateLevel(99)).toBe(1);
  });

  it('returns level 2 at exactly 100 XP', () => {
    expect(calculateLevel(100)).toBe(2);
  });

  it('returns level 3 at 300 XP (100 + 200)', () => {
    expect(calculateLevel(300)).toBe(3);
  });

  it('returns level 4 at 600 XP (100 + 200 + 300)', () => {
    expect(calculateLevel(600)).toBe(4);
  });

  it('returns level 10 at correct threshold', () => {
    // Sum of 100+200+...+900 = 4500
    expect(calculateLevel(4500)).toBe(10);
  });

  it('returns higher level for higher XP', () => {
    expect(calculateLevel(1000)).toBeGreaterThan(calculateLevel(500));
  });
});
```

- [ ] **Step 2: Confirmar que os testes falham**

```bash
cd /Users/winistonalle/Desktop/projetos/pessoal/dev-quest
npx jest --config jest.game.config.js __tests__/lib/game/levelup.test.ts --verbose 2>&1 | tail -10
```

Esperado: FAIL — "Cannot find module '@/lib/game/levelup'"

- [ ] **Step 3: Implementar `lib/game/levelup.ts`**

```ts
// XP to advance FROM level `n` TO level `n+1`
function xpForLevel(level: number): number {
  return level * 100;
}

export function calculateLevel(totalXp: number): number {
  let level = 1;
  let accumulated = 0;
  while (accumulated + xpForLevel(level) <= totalXp) {
    accumulated += xpForLevel(level);
    level++;
  }
  return level;
}

export function xpForCurrentLevel(totalXp: number): { current: number; required: number } {
  let level = 1;
  let accumulated = 0;
  while (accumulated + xpForLevel(level) <= totalXp) {
    accumulated += xpForLevel(level);
    level++;
  }
  return {
    current: totalXp - accumulated,
    required: xpForLevel(level),
  };
}
```

- [ ] **Step 4: Confirmar que os testes passam**

```bash
cd /Users/winistonalle/Desktop/projetos/pessoal/dev-quest
npx jest --config jest.game.config.js __tests__/lib/game/levelup.test.ts --verbose 2>&1 | tail -15
```

Esperado: 7 testes PASS

- [ ] **Step 5: Rodar todos os testes juntos**

```bash
cd /Users/winistonalle/Desktop/projetos/pessoal/dev-quest
npx jest --config jest.game.config.js --verbose 2>&1 | tail -25
```

Esperado: 24 testes PASS (11 rewards + 6 streak + 7 levelup)

- [ ] **Step 6: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add lib/game/levelup.ts __tests__/lib/game/levelup.test.ts
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: add level-up calculation logic (TDD)"
```

---

## Task 4: useProfile hook

**Files:**
- Create: `lib/hooks/useProfile.ts`

- [ ] **Step 1: Criar `lib/hooks/useProfile.ts`**

```ts
import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { calculateLevel, xpForCurrentLevel } from '@/lib/game/levelup';
import type { Profile } from '@/lib/game/types';

interface ProfileState {
  profile: Profile | null;
  level: number;
  xpProgress: { current: number; required: number };
  loading: boolean;
  error: string | null;
}

interface UseProfileReturn extends ProfileState {
  addReward: (coins: number, xp: number) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useProfile(userId: string | undefined): UseProfileReturn {
  const [state, setState] = useState<ProfileState>({
    profile: null,
    level: 1,
    xpProgress: { current: 0, required: 100 },
    loading: true,
    error: null,
  });

  const fetchProfile = useCallback(async () => {
    if (!userId) return;
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      setState(s => ({ ...s, loading: false, error: error.message }));
      return;
    }

    const profile = data as Profile;
    setState({
      profile,
      level: calculateLevel(profile.xp),
      xpProgress: xpForCurrentLevel(profile.xp),
      loading: false,
      error: null,
    });
  }, [userId]);

  useEffect(() => {
    fetchProfile();

    if (!userId) return;
    const channel = supabase
      .channel(`profile:${userId}`)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'profiles', filter: `id=eq.${userId}` },
        () => fetchProfile()
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [userId, fetchProfile]);

  const addReward = useCallback(async (coins: number, xp: number) => {
    if (!userId || !state.profile) return;
    const newXp = state.profile.xp + xp;
    const newCoins = state.profile.coins + coins;
    const newLevel = calculateLevel(newXp);

    await supabase
      .from('profiles')
      .update({ xp: newXp, coins: newCoins, level: newLevel })
      .eq('id', userId);
  }, [userId, state.profile]);

  return { ...state, addReward, refresh: fetchProfile };
}
```

- [ ] **Step 2: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add lib/hooks/
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: add useProfile hook with real-time subscription"
```

---

## Task 5: Completion logic + useHabits hook

**Files:**
- Create: `lib/game/completion.ts`
- Create: `lib/hooks/useHabits.ts`

- [ ] **Step 1: Criar `lib/game/completion.ts`**

```ts
import { SupabaseClient } from '@supabase/supabase-js';
import { calculateReward } from './rewards';
import { calculateNewStreak } from './streak';
import type { Difficulty, RewardResult } from './types';

function todayISO(): string {
  return new Date().toISOString().split('T')[0];
}

export interface CompleteHabitResult {
  reward: RewardResult;
  alreadyDoneToday: boolean;
  newStreak: number;
}

export async function completeHabit(
  supabase: SupabaseClient,
  userId: string,
  habitId: string,
  difficulty: Difficulty,
  currentStreak: number,
  lastCompletionDate: string | null
): Promise<CompleteHabitResult> {
  const today = todayISO();
  const streakResult = calculateNewStreak(lastCompletionDate, today, currentStreak);

  if (streakResult.alreadyDoneToday) {
    return { reward: { coins: 0, xp: 0, streakBonus: false }, alreadyDoneToday: true, newStreak: currentStreak };
  }

  const reward = calculateReward('habit', difficulty, streakResult.newStreak);

  await supabase.from('habit_completions').insert({
    habit_id: habitId,
    user_id: userId,
    completed_date: today,
    coins_earned: reward.coins,
    xp_earned: reward.xp,
    streak_bonus: reward.streakBonus,
  });

  const newLongestStreak = streakResult.newStreak;
  await supabase
    .from('habits')
    .update({ current_streak: streakResult.newStreak, longest_streak: newLongestStreak })
    .eq('id', habitId);

  const { data: profile } = await supabase
    .from('profiles')
    .select('xp, coins, streak_days')
    .eq('id', userId)
    .single();

  if (profile) {
    await supabase
      .from('profiles')
      .update({
        xp: profile.xp + reward.xp,
        coins: profile.coins + reward.coins,
        streak_days: streakResult.newStreak,
        last_completion_date: today,
      })
      .eq('id', userId);
  }

  return { reward, alreadyDoneToday: false, newStreak: streakResult.newStreak };
}

export interface CompleteTodoResult {
  reward: RewardResult;
}

export async function completeTodo(
  supabase: SupabaseClient,
  userId: string,
  todoId: string,
  difficulty: Difficulty
): Promise<CompleteTodoResult> {
  const reward = calculateReward('todo', difficulty, 0);

  await supabase
    .from('todos')
    .update({ is_completed: true, completed_at: new Date().toISOString() })
    .eq('id', todoId);

  const { data: profile } = await supabase
    .from('profiles')
    .select('xp, coins')
    .eq('id', userId)
    .single();

  if (profile) {
    await supabase
      .from('profiles')
      .update({ xp: profile.xp + reward.xp, coins: profile.coins + reward.coins })
      .eq('id', userId);
  }

  return { reward };
}
```

- [ ] **Step 2: Criar `lib/hooks/useHabits.ts`**

```ts
import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { completeHabit, CompleteHabitResult } from '@/lib/game/completion';
import type { Habit, Difficulty } from '@/lib/game/types';

function todayISO(): string {
  return new Date().toISOString().split('T')[0];
}

interface HabitsState {
  habits: Habit[];
  completedTodayIds: Set<string>;
  lastCompletionDateMap: Map<string, string>;
  loading: boolean;
  error: string | null;
}

interface UseHabitsReturn extends HabitsState {
  complete: (habit: Habit) => Promise<CompleteHabitResult>;
  create: (name: string, frequency: 'daily' | 'weekly', difficulty: Difficulty) => Promise<void>;
  remove: (habitId: string) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useHabits(userId: string | undefined): UseHabitsReturn {
  const [state, setState] = useState<HabitsState>({
    habits: [],
    completedTodayIds: new Set(),
    lastCompletionDateMap: new Map(),
    loading: true,
    error: null,
  });

  const fetchHabits = useCallback(async () => {
    if (!userId) return;
    const today = todayISO();

    const [habitsRes, completionsRes] = await Promise.all([
      supabase.from('habits').select('*').eq('user_id', userId).eq('is_active', true).order('created_at'),
      supabase.from('habit_completions')
        .select('habit_id, completed_date')
        .eq('user_id', userId)
        .order('completed_date', { ascending: false }),
    ]);

    if (habitsRes.error) {
      setState(s => ({ ...s, loading: false, error: habitsRes.error.message }));
      return;
    }

    const completedTodayIds = new Set<string>();
    const lastCompletionDateMap = new Map<string, string>();
    for (const c of (completionsRes.data ?? []) as { habit_id: string; completed_date: string }[]) {
      if (c.completed_date === today) completedTodayIds.add(c.habit_id);
      if (!lastCompletionDateMap.has(c.habit_id)) lastCompletionDateMap.set(c.habit_id, c.completed_date);
    }

    setState({
      habits: habitsRes.data as Habit[],
      completedTodayIds,
      lastCompletionDateMap,
      loading: false,
      error: null,
    });
  }, [userId]);

  useEffect(() => { fetchHabits(); }, [fetchHabits]);

  const complete = useCallback(async (habit: Habit) => {
    if (!userId) return { reward: { coins: 0, xp: 0, streakBonus: false }, alreadyDoneToday: true, newStreak: 0 };
    const lastCompletionDate = state.lastCompletionDateMap.get(habit.id) ?? null;
    const result = await completeHabit(supabase, userId, habit.id, habit.difficulty, habit.current_streak, lastCompletionDate);
    if (!result.alreadyDoneToday) {
      setState(s => ({
        ...s,
        completedTodayIds: new Set([...s.completedTodayIds, habit.id]),
        lastCompletionDateMap: new Map([...s.lastCompletionDateMap, [habit.id, todayISO()]]),
      }));
    }
    return result;
  }, [userId, state.lastCompletionDateMap]);

  const create = useCallback(async (name: string, frequency: 'daily' | 'weekly', difficulty: Difficulty) => {
    if (!userId) return;
    await supabase.from('habits').insert({ user_id: userId, name, frequency, difficulty });
    await fetchHabits();
  }, [userId, fetchHabits]);

  const remove = useCallback(async (habitId: string) => {
    await supabase.from('habits').update({ is_active: false }).eq('id', habitId);
    setState(s => ({ ...s, habits: s.habits.filter(h => h.id !== habitId) }));
  }, []);

  return { ...state, complete, create, remove, refresh: fetchHabits };
}
```

- [ ] **Step 3: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add lib/game/completion.ts lib/hooks/useHabits.ts
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: add habit completion logic and useHabits hook"
```

---

## Task 6: useTodos hook

**Files:**
- Create: `lib/hooks/useTodos.ts`

- [ ] **Step 1: Criar `lib/hooks/useTodos.ts`**

```ts
import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { completeTodo, CompleteTodoResult } from '@/lib/game/completion';
import type { Todo, Difficulty } from '@/lib/game/types';

interface TodosState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
}

interface UseTodosReturn extends TodosState {
  complete: (todo: Todo) => Promise<CompleteTodoResult>;
  create: (name: string, difficulty: Difficulty) => Promise<void>;
  remove: (todoId: string) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useTodos(userId: string | undefined): UseTodosReturn {
  const [state, setState] = useState<TodosState>({ todos: [], loading: true, error: null });

  const fetchTodos = useCallback(async () => {
    if (!userId) return;
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .eq('user_id', userId)
      .eq('is_completed', false)
      .order('created_at', { ascending: false });

    if (error) {
      setState(s => ({ ...s, loading: false, error: error.message }));
      return;
    }
    setState({ todos: data as Todo[], loading: false, error: null });
  }, [userId]);

  useEffect(() => { fetchTodos(); }, [fetchTodos]);

  const complete = useCallback(async (todo: Todo) => {
    if (!userId) return { reward: { coins: 0, xp: 0, streakBonus: false } };
    const result = await completeTodo(supabase, userId, todo.id, todo.difficulty);
    setState(s => ({ ...s, todos: s.todos.filter(t => t.id !== todo.id) }));
    return result;
  }, [userId]);

  const create = useCallback(async (name: string, difficulty: Difficulty) => {
    if (!userId) return;
    await supabase.from('todos').insert({ user_id: userId, name, difficulty });
    await fetchTodos();
  }, [userId, fetchTodos]);

  const remove = useCallback(async (todoId: string) => {
    await supabase.from('todos').delete().eq('id', todoId);
    setState(s => ({ ...s, todos: s.todos.filter(t => t.id !== todoId) }));
  }, []);

  return { ...state, complete, create, remove, refresh: fetchTodos };
}
```

- [ ] **Step 2: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add lib/hooks/useTodos.ts
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: add useTodos hook"
```

---

## Task 7: HabitCard + CreateHabitModal

**Files:**
- Create: `components/habits/HabitCard.tsx`
- Create: `components/habits/CreateHabitModal.tsx`

- [ ] **Step 1: Criar `components/habits/HabitCard.tsx`**

```tsx
import { View, TouchableOpacity } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import type { Habit } from '@/lib/game/types';

const DIFFICULTY_COLORS = { easy: '#00ff88', medium: '#ffd700', hard: '#e94560' };
const DIFFICULTY_LABELS = { easy: 'FACIL', medium: 'MEDIO', hard: 'DIFICIL' };

interface HabitCardProps {
  habit: Habit;
  isCompletedToday: boolean;
  onComplete: () => void;
  onDelete: () => void;
}

export function HabitCard({ habit, isCompletedToday, onComplete, onDelete }: HabitCardProps) {
  return (
    <View
      style={{
        backgroundColor: '#16213e',
        borderWidth: 2,
        borderColor: isCompletedToday ? '#00ff88' : '#0f3460',
        padding: 12,
        marginBottom: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <TouchableOpacity
        onPress={onComplete}
        disabled={isCompletedToday}
        style={{
          width: 28,
          height: 28,
          borderWidth: 2,
          borderColor: isCompletedToday ? '#00ff88' : '#e0e0e0',
          backgroundColor: isCompletedToday ? '#00ff88' : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {isCompletedToday && (
          <PixelText size="xs" style={{ color: '#1a1a2e' }}>✓</PixelText>
        )}
      </TouchableOpacity>

      <View style={{ flex: 1 }}>
        <PixelText size="xs" style={{ color: isCompletedToday ? '#888888' : '#e0e0e0', marginBottom: 4 }}>
          {habit.name}
        </PixelText>
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
          <PixelText size="xs" style={{ color: DIFFICULTY_COLORS[habit.difficulty] }}>
            {DIFFICULTY_LABELS[habit.difficulty]}
          </PixelText>
          <PixelText size="xs" style={{ color: '#ffd700' }}>
            🔥 {habit.current_streak}
          </PixelText>
          <PixelText size="xs" style={{ color: '#666666' }}>
            {habit.frequency === 'daily' ? 'DIARIO' : 'SEMANAL'}
          </PixelText>
        </View>
      </View>

      <TouchableOpacity onPress={onDelete} style={{ padding: 4 }}>
        <PixelText size="xs" style={{ color: '#e94560' }}>✕</PixelText>
      </TouchableOpacity>
    </View>
  );
}
```

- [ ] **Step 2: Criar `components/habits/CreateHabitModal.tsx`**

```tsx
import { useState } from 'react';
import { View, Modal, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import { Button } from '@/components/ui/Button';
import type { Difficulty } from '@/lib/game/types';

interface CreateHabitModalProps {
  visible: boolean;
  onClose: () => void;
  onCreate: (name: string, frequency: 'daily' | 'weekly', difficulty: Difficulty) => Promise<void>;
}

const DIFFICULTIES: { key: Difficulty; label: string; color: string }[] = [
  { key: 'easy',   label: 'FACIL',   color: '#00ff88' },
  { key: 'medium', label: 'MEDIO',   color: '#ffd700' },
  { key: 'hard',   label: 'DIFICIL', color: '#e94560' },
];

export function CreateHabitModal({ visible, onClose, onCreate }: CreateHabitModalProps) {
  const [name, setName] = useState('');
  const [frequency, setFrequency] = useState<'daily' | 'weekly'>('daily');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [loading, setLoading] = useState(false);

  async function handleCreate() {
    if (!name.trim()) return;
    setLoading(true);
    await onCreate(name.trim(), frequency, difficulty);
    setLoading(false);
    setName('');
    setFrequency('daily');
    setDifficulty('medium');
    onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.7)' }}>
        <View style={{ backgroundColor: '#1a1a2e', borderTopWidth: 2, borderColor: '#0f3460', padding: 24, gap: 16 }}>
          <PixelText size="sm" style={{ color: '#ffd700', marginBottom: 8 }}>NOVO HABITO</PixelText>

          <TextInput
            placeholder="Nome do habito..."
            placeholderTextColor="#666"
            value={name}
            onChangeText={setName}
            style={{
              backgroundColor: '#16213e',
              borderWidth: 1,
              borderColor: '#e0e0e0',
              paddingHorizontal: 16,
              paddingVertical: 12,
              color: '#e0e0e0',
              fontFamily: 'PressStart2P_400Regular',
              fontSize: 10,
            }}
          />

          <View>
            <PixelText size="xs" style={{ color: '#888888', marginBottom: 8 }}>FREQUENCIA:</PixelText>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {(['daily', 'weekly'] as const).map(f => (
                <TouchableOpacity
                  key={f}
                  onPress={() => setFrequency(f)}
                  style={{
                    flex: 1,
                    padding: 10,
                    borderWidth: 2,
                    borderColor: frequency === f ? '#ffd700' : '#0f3460',
                    backgroundColor: frequency === f ? '#0f3460' : '#16213e',
                    alignItems: 'center',
                  }}
                >
                  <PixelText size="xs" style={{ color: frequency === f ? '#ffd700' : '#e0e0e0' }}>
                    {f === 'daily' ? 'DIARIO' : 'SEMANAL'}
                  </PixelText>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View>
            <PixelText size="xs" style={{ color: '#888888', marginBottom: 8 }}>DIFICULDADE:</PixelText>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {DIFFICULTIES.map(d => (
                <TouchableOpacity
                  key={d.key}
                  onPress={() => setDifficulty(d.key)}
                  style={{
                    flex: 1,
                    padding: 10,
                    borderWidth: 2,
                    borderColor: difficulty === d.key ? d.color : '#0f3460',
                    backgroundColor: difficulty === d.key ? '#0f3460' : '#16213e',
                    alignItems: 'center',
                  }}
                >
                  <PixelText size="xs" style={{ color: difficulty === d.key ? d.color : '#e0e0e0' }}>
                    {d.label}
                  </PixelText>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <Button label={loading ? 'CRIANDO...' : 'CRIAR'} onPress={handleCreate} disabled={loading || !name.trim()} variant="gold" />
          <Button label="CANCELAR" onPress={onClose} variant="secondary" />
        </View>
      </View>
    </Modal>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add components/habits/
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: add HabitCard and CreateHabitModal components"
```

---

## Task 8: Habits screen

**Files:**
- Create: `app/(app)/habits.tsx`

- [ ] **Step 1: Criar `app/(app)/habits.tsx`**

```tsx
import { useState } from 'react';
import { View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useAuth } from '@/lib/auth/AuthContext';
import { useHabits } from '@/lib/hooks/useHabits';
import { HabitCard } from '@/components/habits/HabitCard';
import { CreateHabitModal } from '@/components/habits/CreateHabitModal';
import { RewardToast } from '@/components/game/RewardToast';
import { PixelText } from '@/components/ui/PixelText';
import type { RewardResult } from '@/lib/game/types';

export default function HabitsScreen() {
  const { user } = useAuth();
  const { habits, completedTodayIds, loading, complete, create, remove } = useHabits(user?.id);
  const [modalVisible, setModalVisible] = useState(false);
  const [lastReward, setLastReward] = useState<RewardResult | null>(null);

  async function handleComplete(habit: typeof habits[0]) {
    const result = await complete(habit);
    if (result.alreadyDoneToday) {
      Alert.alert('Ja feito!', 'Voce ja completou esse habito hoje.');
      return;
    }
    setLastReward(result.reward);
  }

  async function handleDelete(habitId: string) {
    Alert.alert('Remover habito?', 'Isso vai arquivar o habito.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: () => remove(habitId) },
    ]);
  }

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: '#1a1a2e', alignItems: 'center', justifyContent: 'center' }}>
        <PixelText size="xs" style={{ color: '#ffd700' }}>CARREGANDO...</PixelText>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#1a1a2e' }}>
      <RewardToast reward={lastReward} onDismiss={() => setLastReward(null)} />

      <View style={{ paddingHorizontal: 16, paddingTop: 48, paddingBottom: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <PixelText size="sm" style={{ color: '#ffd700' }}>HABITOS</PixelText>
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={{ backgroundColor: '#0f3460', borderWidth: 2, borderColor: '#ffd700', paddingHorizontal: 12, paddingVertical: 8 }}
        >
          <PixelText size="xs" style={{ color: '#ffd700' }}>+ NOVO</PixelText>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1, paddingHorizontal: 16 }} contentContainerStyle={{ paddingBottom: 24 }}>
        {habits.length === 0 ? (
          <View style={{ alignItems: 'center', paddingTop: 48 }}>
            <PixelText size="xs" style={{ color: '#888888', textAlign: 'center', lineHeight: 20 }}>
              NENHUM HABITO AINDA.{'\n'}CRIE UM PARA COMECAR!
            </PixelText>
          </View>
        ) : (
          habits.map(habit => (
            <HabitCard
              key={habit.id}
              habit={habit}
              isCompletedToday={completedTodayIds.has(habit.id)}
              onComplete={() => handleComplete(habit)}
              onDelete={() => handleDelete(habit.id)}
            />
          ))
        )}
      </ScrollView>

      <CreateHabitModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onCreate={create}
      />
    </View>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add app/\(app\)/habits.tsx
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: add habits screen"
```

---

## Task 9: TodoCard + CreateTodoModal + Todos screen

**Files:**
- Create: `components/todos/TodoCard.tsx`
- Create: `components/todos/CreateTodoModal.tsx`
- Create: `app/(app)/todos.tsx`

- [ ] **Step 1: Criar `components/todos/TodoCard.tsx`**

```tsx
import { View, TouchableOpacity } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import type { Todo } from '@/lib/game/types';

const DIFFICULTY_COINS = { easy: 15, medium: 35, hard: 70 };
const DIFFICULTY_COLORS = { easy: '#00ff88', medium: '#ffd700', hard: '#e94560' };
const DIFFICULTY_LABELS = { easy: 'FACIL', medium: 'MEDIO', hard: 'DIFICIL' };

interface TodoCardProps {
  todo: Todo;
  onComplete: () => void;
  onDelete: () => void;
}

export function TodoCard({ todo, onComplete, onDelete }: TodoCardProps) {
  return (
    <View
      style={{
        backgroundColor: '#16213e',
        borderWidth: 2,
        borderColor: '#0f3460',
        padding: 12,
        marginBottom: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <TouchableOpacity
        onPress={onComplete}
        style={{
          width: 28,
          height: 28,
          borderWidth: 2,
          borderColor: '#e0e0e0',
          backgroundColor: 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <PixelText size="xs" style={{ color: '#0f3460' }}>✓</PixelText>
      </TouchableOpacity>

      <View style={{ flex: 1 }}>
        <PixelText size="xs" style={{ color: '#e0e0e0', marginBottom: 4 }}>{todo.name}</PixelText>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <PixelText size="xs" style={{ color: DIFFICULTY_COLORS[todo.difficulty] }}>
            {DIFFICULTY_LABELS[todo.difficulty]}
          </PixelText>
          <PixelText size="xs" style={{ color: '#ffd700' }}>
            +{DIFFICULTY_COINS[todo.difficulty]} coins
          </PixelText>
        </View>
      </View>

      <TouchableOpacity onPress={onDelete} style={{ padding: 4 }}>
        <PixelText size="xs" style={{ color: '#e94560' }}>✕</PixelText>
      </TouchableOpacity>
    </View>
  );
}
```

- [ ] **Step 2: Criar `components/todos/CreateTodoModal.tsx`**

```tsx
import { useState } from 'react';
import { View, Modal, TextInput, TouchableOpacity } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import { Button } from '@/components/ui/Button';
import type { Difficulty } from '@/lib/game/types';

interface CreateTodoModalProps {
  visible: boolean;
  onClose: () => void;
  onCreate: (name: string, difficulty: Difficulty) => Promise<void>;
}

const DIFFICULTIES: { key: Difficulty; label: string; color: string; coins: number }[] = [
  { key: 'easy',   label: 'FACIL',   color: '#00ff88', coins: 15 },
  { key: 'medium', label: 'MEDIO',   color: '#ffd700', coins: 35 },
  { key: 'hard',   label: 'DIFICIL', color: '#e94560', coins: 70 },
];

export function CreateTodoModal({ visible, onClose, onCreate }: CreateTodoModalProps) {
  const [name, setName] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [loading, setLoading] = useState(false);

  async function handleCreate() {
    if (!name.trim()) return;
    setLoading(true);
    await onCreate(name.trim(), difficulty);
    setLoading(false);
    setName('');
    setDifficulty('medium');
    onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.7)' }}>
        <View style={{ backgroundColor: '#1a1a2e', borderTopWidth: 2, borderColor: '#0f3460', padding: 24, gap: 16 }}>
          <PixelText size="sm" style={{ color: '#ffd700', marginBottom: 8 }}>NOVA TAREFA</PixelText>

          <TextInput
            placeholder="Nome da tarefa..."
            placeholderTextColor="#666"
            value={name}
            onChangeText={setName}
            style={{
              backgroundColor: '#16213e',
              borderWidth: 1,
              borderColor: '#e0e0e0',
              paddingHorizontal: 16,
              paddingVertical: 12,
              color: '#e0e0e0',
              fontFamily: 'PressStart2P_400Regular',
              fontSize: 10,
            }}
          />

          <View>
            <PixelText size="xs" style={{ color: '#888888', marginBottom: 8 }}>DIFICULDADE:</PixelText>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {DIFFICULTIES.map(d => (
                <TouchableOpacity
                  key={d.key}
                  onPress={() => setDifficulty(d.key)}
                  style={{
                    flex: 1,
                    padding: 10,
                    borderWidth: 2,
                    borderColor: difficulty === d.key ? d.color : '#0f3460',
                    backgroundColor: difficulty === d.key ? '#0f3460' : '#16213e',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <PixelText size="xs" style={{ color: difficulty === d.key ? d.color : '#e0e0e0' }}>
                    {d.label}
                  </PixelText>
                  <PixelText size="xs" style={{ color: '#ffd700' }}>+{d.coins}</PixelText>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <Button label={loading ? 'CRIANDO...' : 'CRIAR'} onPress={handleCreate} disabled={loading || !name.trim()} variant="gold" />
          <Button label="CANCELAR" onPress={onClose} variant="secondary" />
        </View>
      </View>
    </Modal>
  );
}
```

- [ ] **Step 3: Criar `app/(app)/todos.tsx`**

```tsx
import { useState } from 'react';
import { View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useAuth } from '@/lib/auth/AuthContext';
import { useTodos } from '@/lib/hooks/useTodos';
import { TodoCard } from '@/components/todos/TodoCard';
import { CreateTodoModal } from '@/components/todos/CreateTodoModal';
import { RewardToast } from '@/components/game/RewardToast';
import { PixelText } from '@/components/ui/PixelText';
import type { RewardResult } from '@/lib/game/types';

export default function TodosScreen() {
  const { user } = useAuth();
  const { todos, loading, complete, create, remove } = useTodos(user?.id);
  const [modalVisible, setModalVisible] = useState(false);
  const [lastReward, setLastReward] = useState<RewardResult | null>(null);

  async function handleComplete(todo: typeof todos[0]) {
    const result = await complete(todo);
    setLastReward(result.reward);
  }

  async function handleDelete(todoId: string) {
    Alert.alert('Remover tarefa?', '', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: () => remove(todoId) },
    ]);
  }

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: '#1a1a2e', alignItems: 'center', justifyContent: 'center' }}>
        <PixelText size="xs" style={{ color: '#ffd700' }}>CARREGANDO...</PixelText>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#1a1a2e' }}>
      <RewardToast reward={lastReward} onDismiss={() => setLastReward(null)} />

      <View style={{ paddingHorizontal: 16, paddingTop: 48, paddingBottom: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <PixelText size="sm" style={{ color: '#ffd700' }}>TAREFAS</PixelText>
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={{ backgroundColor: '#0f3460', borderWidth: 2, borderColor: '#ffd700', paddingHorizontal: 12, paddingVertical: 8 }}
        >
          <PixelText size="xs" style={{ color: '#ffd700' }}>+ NOVO</PixelText>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1, paddingHorizontal: 16 }} contentContainerStyle={{ paddingBottom: 24 }}>
        {todos.length === 0 ? (
          <View style={{ alignItems: 'center', paddingTop: 48 }}>
            <PixelText size="xs" style={{ color: '#888888', textAlign: 'center', lineHeight: 20 }}>
              NENHUMA TAREFA PENDENTE.{'\n'}ADICIONE UMA!
            </PixelText>
          </View>
        ) : (
          todos.map(todo => (
            <TodoCard
              key={todo.id}
              todo={todo}
              onComplete={() => handleComplete(todo)}
              onDelete={() => handleDelete(todo.id)}
            />
          ))
        )}
      </ScrollView>

      <CreateTodoModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onCreate={create}
      />
    </View>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add components/todos/ app/\(app\)/todos.tsx
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: add todos screen with card and modal"
```

---

## Task 10: StatsBar + RewardToast + AvatarPlaceholder

**Files:**
- Create: `components/game/StatsBar.tsx`
- Create: `components/game/RewardToast.tsx`
- Create: `components/game/AvatarPlaceholder.tsx`

- [ ] **Step 1: Criar `components/game/StatsBar.tsx`**

```tsx
import { View } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import { ProgressBar } from '@/components/ui/ProgressBar';

interface StatsBarProps {
  level: number;
  xpCurrent: number;
  xpRequired: number;
  coins: number;
  streak: number;
}

export function StatsBar({ level, xpCurrent, xpRequired, coins, streak }: StatsBarProps) {
  return (
    <View style={{ backgroundColor: '#16213e', borderBottomWidth: 2, borderColor: '#0f3460', padding: 12, gap: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={{ backgroundColor: '#0f3460', borderWidth: 2, borderColor: '#ffd700', paddingHorizontal: 8, paddingVertical: 4 }}>
            <PixelText size="xs" style={{ color: '#ffd700' }}>LVL {level}</PixelText>
          </View>
          <PixelText size="xs" style={{ color: '#ffd700' }}>💰 {coins}</PixelText>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <PixelText size="xs" style={{ color: streak > 0 ? '#e94560' : '#666666' }}>🔥 {streak}</PixelText>
          <PixelText size="xs" style={{ color: '#666666' }}>DIAS</PixelText>
        </View>
      </View>
      <ProgressBar
        current={xpCurrent}
        max={xpRequired}
        label={`XP: ${xpCurrent}/${xpRequired}`}
        color="#00ff88"
      />
    </View>
  );
}
```

- [ ] **Step 2: Criar `components/game/RewardToast.tsx`**

```tsx
import { useEffect, useRef } from 'react';
import { View, Animated } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';
import type { RewardResult } from '@/lib/game/types';

interface RewardToastProps {
  reward: RewardResult | null;
  onDismiss: () => void;
}

export function RewardToast({ reward, onDismiss }: RewardToastProps) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!reward || reward.coins === 0) return;
    opacity.setValue(0);
    Animated.sequence([
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.delay(1500),
      Animated.timing(opacity, { toValue: 0, duration: 400, useNativeDriver: true }),
    ]).start(() => onDismiss());
  }, [reward, opacity, onDismiss]);

  if (!reward || reward.coins === 0) return null;

  return (
    <Animated.View
      style={{
        position: 'absolute',
        top: 100,
        left: 0,
        right: 0,
        zIndex: 999,
        alignItems: 'center',
        opacity,
      }}
      pointerEvents="none"
    >
      <View style={{ backgroundColor: '#0f3460', borderWidth: 2, borderColor: '#ffd700', paddingHorizontal: 16, paddingVertical: 10, gap: 4 }}>
        <PixelText size="xs" style={{ color: '#ffd700', textAlign: 'center' }}>
          +{reward.coins} COINS  +{reward.xp} XP
        </PixelText>
        {reward.streakBonus && (
          <PixelText size="xs" style={{ color: '#e94560', textAlign: 'center' }}>
            🔥 STREAK BONUS!
          </PixelText>
        )}
      </View>
    </Animated.View>
  );
}
```

- [ ] **Step 3: Criar `components/game/AvatarPlaceholder.tsx`**

```tsx
import { View } from 'react-native';
import { PixelText } from '@/components/ui/PixelText';

interface AvatarPlaceholderProps {
  size?: 'sm' | 'md' | 'lg';
}

const sizes = { sm: 80, md: 160, lg: 240 };

export function AvatarPlaceholder({ size = 'md' }: AvatarPlaceholderProps) {
  const dim = sizes[size];
  return (
    <View
      style={{
        width: dim,
        height: dim,
        backgroundColor: '#16213e',
        borderWidth: 2,
        borderColor: '#0f3460',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
      }}
    >
      <PixelText size="xs" style={{ color: '#0f3460', textAlign: 'center', lineHeight: 16 }}>
        {'[DEV]\n[SETUP]'}
      </PixelText>
      <PixelText size="xs" style={{ color: '#333', textAlign: 'center' }}>
        PLAN 3
      </PixelText>
    </View>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add components/game/
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: add StatsBar, RewardToast and AvatarPlaceholder components"
```

---

## Task 11: Home screen real

**Files:**
- Modify: `app/(app)/index.tsx`

- [ ] **Step 1: Substituir o placeholder pela tela real**

```tsx
import { View, ScrollView } from 'react-native';
import { useAuth } from '@/lib/auth/AuthContext';
import { useProfile } from '@/lib/hooks/useProfile';
import { useHabits } from '@/lib/hooks/useHabits';
import { StatsBar } from '@/components/game/StatsBar';
import { AvatarPlaceholder } from '@/components/game/AvatarPlaceholder';
import { RewardToast } from '@/components/game/RewardToast';
import { HabitCard } from '@/components/habits/HabitCard';
import { PixelText } from '@/components/ui/PixelText';
import { useState } from 'react';
import type { RewardResult } from '@/lib/game/types';

export default function HomeScreen() {
  const { user } = useAuth();
  const { profile, level, xpProgress } = useProfile(user?.id);
  const { habits, completedTodayIds, complete } = useHabits(user?.id);
  const [lastReward, setLastReward] = useState<RewardResult | null>(null);

  const todayHabits = habits.filter(h => h.frequency === 'daily').slice(0, 3);
  const completedCount = habits.filter(h => completedTodayIds.has(h.id)).length;

  async function handleComplete(habit: typeof habits[0]) {
    const result = await complete(habit, habit.current_streak > 0
      ? new Date(Date.now() - 86400000).toISOString().split('T')[0]
      : null
    );
    if (!result.alreadyDoneToday) setLastReward(result.reward);
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#1a1a2e' }}>
      <RewardToast reward={lastReward} onDismiss={() => setLastReward(null)} />

      {profile && (
        <StatsBar
          level={level}
          xpCurrent={xpProgress.current}
          xpRequired={xpProgress.required}
          coins={profile.coins}
          streak={profile.streak_days}
        />
      )}

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={{ alignItems: 'center', paddingVertical: 24 }}>
          <AvatarPlaceholder size="lg" />
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <PixelText size="xs" style={{ color: '#ffd700' }}>HOJE</PixelText>
            <PixelText size="xs" style={{ color: '#888888' }}>
              {completedCount}/{habits.filter(h => h.frequency === 'daily').length}
            </PixelText>
          </View>

          {todayHabits.length === 0 ? (
            <PixelText size="xs" style={{ color: '#888888', textAlign: 'center', paddingTop: 16 }}>
              VA EM HABITS PARA{'\n'}CRIAR SEUS HABITOS
            </PixelText>
          ) : (
            todayHabits.map(habit => (
              <HabitCard
                key={habit.id}
                habit={habit}
                isCompletedToday={completedTodayIds.has(habit.id)}
                onComplete={() => handleComplete(habit)}
                onDelete={() => {}}
              />
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest add app/\(app\)/index.tsx
git -C /Users/winistonalle/Desktop/projetos/pessoal/dev-quest commit -m "feat: implement home screen with avatar, stats and daily habits"
```

---

## Verificação Final do Plano 2

- [ ] Rodar todos os testes de game logic:
```bash
cd /Users/winistonalle/Desktop/projetos/pessoal/dev-quest
npx jest --config jest.game.config.js --verbose 2>&1 | tail -30
```
Esperado: 24 testes PASS (11 rewards + 6 streak + 7 levelup)

- [ ] Verificar estrutura final:
```bash
ls /Users/winistonalle/Desktop/projetos/pessoal/dev-quest/app/\(app\)/
ls /Users/winistonalle/Desktop/projetos/pessoal/dev-quest/lib/hooks/
ls /Users/winistonalle/Desktop/projetos/pessoal/dev-quest/components/game/
ls /Users/winistonalle/Desktop/projetos/pessoal/dev-quest/components/habits/
ls /Users/winistonalle/Desktop/projetos/pessoal/dev-quest/components/todos/
```

---

## Próximo: Plano 3 — Visual System

O Plano 3 implementa:
- Sistema de pixel art (sprite sheets ou PNGs individuais)
- Renderização do avatar do dev (skin tone, cabelo, roupa, acessórios)
- Renderização do setup/desk (monitor, teclado, cadeira, mesa, ambiente)
- Substituição do AvatarPlaceholder pelo componente real
- Editor de personagem (tela de customização)
