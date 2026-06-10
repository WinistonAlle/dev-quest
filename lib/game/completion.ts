import { SupabaseClient } from '@supabase/supabase-js';
import { calculateReward } from './rewards';
import { calculateNewStreak } from './streak';
import { calculateLevel } from './levelup';
import type { Difficulty, RewardResult } from './types';

const UNIQUE_VIOLATION = '23505';
const NO_REWARD: RewardResult = { coins: 0, xp: 0, streakBonus: false };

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
  longestStreak: number,
  lastCompletionDate: string | null
): Promise<CompleteHabitResult> {
  const today = todayISO();
  const streakResult = calculateNewStreak(lastCompletionDate, today, currentStreak);

  if (streakResult.alreadyDoneToday) {
    return { reward: NO_REWARD, alreadyDoneToday: true, newStreak: currentStreak };
  }

  const reward = calculateReward('habit', difficulty, streakResult.newStreak);

  const { error: insertError } = await supabase.from('habit_completions').insert({
    habit_id: habitId,
    user_id: userId,
    completed_date: today,
    coins_earned: reward.coins,
    xp_earned: reward.xp,
    streak_bonus: reward.streakBonus,
  });

  if (insertError) {
    // unique constraint: o estado local estava desatualizado e o hábito já foi completado hoje
    if (insertError.code === UNIQUE_VIOLATION) {
      return { reward: NO_REWARD, alreadyDoneToday: true, newStreak: currentStreak };
    }
    throw new Error(insertError.message);
  }

  await supabase
    .from('habits')
    .update({
      current_streak: streakResult.newStreak,
      longest_streak: Math.max(longestStreak, streakResult.newStreak),
    })
    .eq('id', habitId);

  const { data: profile } = await supabase
    .from('profiles')
    .select('xp, coins, streak_days, last_completion_date')
    .eq('id', userId)
    .single();

  if (profile) {
    // streak global do perfil é calculado a partir do histórico do próprio perfil,
    // independente do streak individual do hábito
    const globalStreak = calculateNewStreak(profile.last_completion_date, today, profile.streak_days);
    const newXp = profile.xp + reward.xp;
    await supabase
      .from('profiles')
      .update({
        xp: newXp,
        coins: profile.coins + reward.coins,
        level: calculateLevel(newXp),
        streak_days: globalStreak.alreadyDoneToday ? profile.streak_days : globalStreak.newStreak,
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

  const { error: updateError } = await supabase
    .from('todos')
    .update({ is_completed: true, completed_at: new Date().toISOString() })
    .eq('id', todoId);

  if (updateError) {
    throw new Error(updateError.message);
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('xp, coins')
    .eq('id', userId)
    .single();

  if (profile) {
    const newXp = profile.xp + reward.xp;
    await supabase
      .from('profiles')
      .update({
        xp: newXp,
        coins: profile.coins + reward.coins,
        level: calculateLevel(newXp),
      })
      .eq('id', userId);
  }

  return { reward };
}
