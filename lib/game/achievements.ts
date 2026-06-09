import type { Slot } from '@/lib/game/types';

export interface AchievementCheckContext {
  level: number;
  streakDays: number;
  totalHabitCompletions: number;
  totalTodosCompleted: number;
  ownedSetupSlots: Set<string>;
  unlockedKeys: Set<string>;
}

const SETUP_SLOTS_REQUIRED: Slot[] = ['monitor', 'keyboard', 'chair', 'desk', 'environment', 'peripherals'];

export function getNewlyUnlockedKeys(ctx: AchievementCheckContext): string[] {
  const newKeys: string[] = [];

  const check = (key: string, condition: boolean) => {
    if (condition && !ctx.unlockedKeys.has(key)) newKeys.push(key);
  };

  check('first_commit', ctx.totalHabitCompletions >= 1);
  check('code_streak', ctx.streakDays >= 7);
  check('no_days_off', ctx.streakDays >= 30);
  check('senior_dev', ctx.level >= 10);
  check('big_brain', ctx.totalTodosCompleted >= 100);
  check('setup_master', SETUP_SLOTS_REQUIRED.every(s => ctx.ownedSetupSlots.has(s)));

  return newKeys;
}
