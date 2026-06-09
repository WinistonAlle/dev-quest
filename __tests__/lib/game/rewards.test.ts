import { calculateReward, LEVEL_THRESHOLDS, xpToNextLevel } from '@/lib/game/rewards';

describe('calculateReward', () => {
  it('returns correct coins and xp for easy habit', () => {
    const result = calculateReward('habit', 'easy', 1);
    expect(result.coins).toBe(10);
    expect(result.xp).toBe(15);
    expect(result.streakBonus).toBe(false);
  });

  it('returns correct coins and xp for medium habit', () => {
    const result = calculateReward('habit', 'medium', 1);
    expect(result.coins).toBe(20);
    expect(result.xp).toBe(30);
  });

  it('returns correct coins and xp for hard habit', () => {
    const result = calculateReward('habit', 'hard', 1);
    expect(result.coins).toBe(40);
    expect(result.xp).toBe(60);
  });

  it('applies 50% streak bonus at 7-day streak', () => {
    const result = calculateReward('habit', 'easy', 7);
    expect(result.coins).toBe(15); // 10 * 1.5
    expect(result.streakBonus).toBe(true);
  });

  it('applies streak bonus at multiples of 7', () => {
    const result = calculateReward('habit', 'medium', 14);
    expect(result.coins).toBe(30); // 20 * 1.5
    expect(result.streakBonus).toBe(true);
  });

  it('returns correct coins for easy todo (no streak)', () => {
    const result = calculateReward('todo', 'easy', 0);
    expect(result.coins).toBe(15);
    expect(result.xp).toBe(20);
    expect(result.streakBonus).toBe(false);
  });

  it('returns correct coins for medium todo', () => {
    const result = calculateReward('todo', 'medium', 0);
    expect(result.coins).toBe(35);
    expect(result.xp).toBe(50);
  });

  it('returns correct coins for hard todo', () => {
    const result = calculateReward('todo', 'hard', 0);
    expect(result.coins).toBe(70);
    expect(result.xp).toBe(100);
  });
});

describe('xpToNextLevel', () => {
  it('returns xp needed for level 2', () => {
    expect(xpToNextLevel(1)).toBe(100);
  });

  it('returns higher xp for higher levels', () => {
    expect(xpToNextLevel(5)).toBeGreaterThan(xpToNextLevel(1));
  });
});

describe('LEVEL_THRESHOLDS', () => {
  it('has threshold for level 1', () => {
    expect(LEVEL_THRESHOLDS[1]).toBeDefined();
  });
});
