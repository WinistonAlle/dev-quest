import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { completeHabit, CompleteHabitResult } from '@/lib/game/completion';
import { calculateReward } from '@/lib/game/rewards';
import { checkAndUnlockAchievements } from '@/lib/hooks/useAchievements';
import { PREVIEW, PREVIEW_HABITS, PREVIEW_COMPLETED_TODAY } from '@/lib/dev/preview';
import type { Habit, Difficulty, Achievement } from '@/lib/game/types';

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
  complete: (habit: Habit) => Promise<CompleteHabitResult & { newAchievements: Achievement[] }>;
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
    if (PREVIEW) {
      setState({
        habits: PREVIEW_HABITS,
        completedTodayIds: new Set(PREVIEW_COMPLETED_TODAY),
        lastCompletionDateMap: new Map(),
        loading: false,
        error: null,
      });
      return;
    }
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
    if (!userId) return { reward: { coins: 0, xp: 0, streakBonus: false }, alreadyDoneToday: true, newStreak: 0, newAchievements: [] as Achievement[] };

    // preview: recompensa calculada localmente, sem gravar nada. Usa a mesma
    // calculateReward da produção, então o toast mostra os números reais.
    if (PREVIEW) {
      if (state.completedTodayIds.has(habit.id)) {
        return { reward: { coins: 0, xp: 0, streakBonus: false }, alreadyDoneToday: true, newStreak: habit.current_streak, newAchievements: [] as Achievement[] };
      }
      const newStreak = habit.current_streak + 1;
      const reward = calculateReward('habit', habit.difficulty, newStreak);
      setState(s => ({
        ...s,
        habits: s.habits.map(h => h.id === habit.id
          ? { ...h, current_streak: newStreak, longest_streak: Math.max(h.longest_streak, newStreak) }
          : h),
        completedTodayIds: new Set([...s.completedTodayIds, habit.id]),
      }));
      return { reward, alreadyDoneToday: false, newStreak, newAchievements: [] as Achievement[] };
    }

    const lastCompletionDate = state.lastCompletionDateMap.get(habit.id) ?? null;
    const result = await completeHabit(supabase, userId, habit.id, habit.difficulty, habit.current_streak, habit.longest_streak, lastCompletionDate);
    if (!result.alreadyDoneToday) {
      setState(s => ({
        ...s,
        habits: s.habits.map(h => h.id === habit.id
          ? { ...h, current_streak: result.newStreak, longest_streak: Math.max(h.longest_streak, result.newStreak) }
          : h),
        completedTodayIds: new Set([...s.completedTodayIds, habit.id]),
        lastCompletionDateMap: new Map([...s.lastCompletionDateMap, [habit.id, todayISO()]]),
      }));
    }
    const newAchievements = result.alreadyDoneToday ? [] : await checkAndUnlockAchievements(userId);
    return { ...result, newAchievements };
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
