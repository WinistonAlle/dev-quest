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
