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
