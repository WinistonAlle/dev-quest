import type { Difficulty, RewardResult } from './types';

const HABIT_REWARDS: Record<Difficulty, { coins: number; xp: number }> = {
  easy:   { coins: 10, xp: 15 },
  medium: { coins: 20, xp: 30 },
  hard:   { coins: 40, xp: 60 },
};

const TODO_REWARDS: Record<Difficulty, { coins: number; xp: number }> = {
  easy:   { coins: 15, xp: 20 },
  medium: { coins: 35, xp: 50 },
  hard:   { coins: 70, xp: 100 },
};

const STREAK_BONUS_INTERVAL = 7;
const STREAK_BONUS_MULTIPLIER = 1.5;

export function calculateReward(
  type: 'habit' | 'todo',
  difficulty: Difficulty,
  currentStreak: number
): RewardResult {
  const base = type === 'habit' ? HABIT_REWARDS[difficulty] : TODO_REWARDS[difficulty];
  const streakBonus = type === 'habit' && currentStreak > 0 && currentStreak % STREAK_BONUS_INTERVAL === 0;

  return {
    coins: streakBonus ? Math.floor(base.coins * STREAK_BONUS_MULTIPLIER) : base.coins,
    xp: base.xp,
    streakBonus,
  };
}

export function xpToNextLevel(level: number): number {
  return level * 100;
}

export const LEVEL_THRESHOLDS: Record<number, number> = Object.fromEntries(
  Array.from({ length: 50 }, (_, i) => {
    const level = i + 1;
    const totalXp = Array.from({ length: level - 1 }, (__, j) => xpToNextLevel(j + 1))
      .reduce((acc, val) => acc + val, 0);
    return [level, totalXp];
  })
);
