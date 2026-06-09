import { getNewlyUnlockedKeys, type AchievementCheckContext } from '@/lib/game/achievements';

const base: AchievementCheckContext = {
  level: 1,
  streakDays: 0,
  totalHabitCompletions: 0,
  totalTodosCompleted: 0,
  ownedSetupSlots: new Set(),
  unlockedKeys: new Set(),
};

describe('getNewlyUnlockedKeys', () => {
  it('returns nothing when no conditions met', () => {
    expect(getNewlyUnlockedKeys(base)).toEqual([]);
  });

  it('unlocks first_commit after 1 habit completion', () => {
    const keys = getNewlyUnlockedKeys({ ...base, totalHabitCompletions: 1 });
    expect(keys).toContain('first_commit');
  });

  it('does not unlock first_commit if already unlocked', () => {
    const keys = getNewlyUnlockedKeys({
      ...base,
      totalHabitCompletions: 1,
      unlockedKeys: new Set(['first_commit']),
    });
    expect(keys).not.toContain('first_commit');
  });

  it('unlocks code_streak at streakDays >= 7', () => {
    expect(getNewlyUnlockedKeys({ ...base, streakDays: 7 })).toContain('code_streak');
    expect(getNewlyUnlockedKeys({ ...base, streakDays: 6 })).not.toContain('code_streak');
  });

  it('unlocks no_days_off at streakDays >= 30', () => {
    expect(getNewlyUnlockedKeys({ ...base, streakDays: 30 })).toContain('no_days_off');
    expect(getNewlyUnlockedKeys({ ...base, streakDays: 29 })).not.toContain('no_days_off');
  });

  it('unlocks senior_dev at level >= 10', () => {
    expect(getNewlyUnlockedKeys({ ...base, level: 10 })).toContain('senior_dev');
    expect(getNewlyUnlockedKeys({ ...base, level: 9 })).not.toContain('senior_dev');
  });

  it('unlocks big_brain at totalTodosCompleted >= 100', () => {
    expect(getNewlyUnlockedKeys({ ...base, totalTodosCompleted: 100 })).toContain('big_brain');
    expect(getNewlyUnlockedKeys({ ...base, totalTodosCompleted: 99 })).not.toContain('big_brain');
  });

  it('unlocks setup_master when all 6 setup slots owned', () => {
    const allSlots = new Set(['monitor', 'keyboard', 'chair', 'desk', 'environment', 'peripherals'] as const);
    expect(getNewlyUnlockedKeys({ ...base, ownedSetupSlots: allSlots })).toContain('setup_master');
  });

  it('does not unlock setup_master with only 5 setup slots', () => {
    const fiveSlots = new Set(['monitor', 'keyboard', 'chair', 'desk', 'environment'] as const);
    expect(getNewlyUnlockedKeys({ ...base, ownedSetupSlots: fiveSlots })).not.toContain('setup_master');
  });

  it('returns multiple keys when multiple conditions met simultaneously', () => {
    const keys = getNewlyUnlockedKeys({ ...base, totalHabitCompletions: 5, streakDays: 7 });
    expect(keys).toContain('first_commit');
    expect(keys).toContain('code_streak');
  });
});
