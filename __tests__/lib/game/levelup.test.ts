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
