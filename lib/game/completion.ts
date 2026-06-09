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
