interface StreakResult {
  newStreak: number;
  alreadyDoneToday: boolean;
  streakBonusDay: boolean;
}

export function calculateNewStreak(
  lastCompletionDate: string | null,
  today: string,
  currentStreak: number
): StreakResult {
  if (lastCompletionDate === today) {
    return { newStreak: currentStreak, alreadyDoneToday: true, streakBonusDay: false };
  }

  let newStreak: number;
  if (lastCompletionDate === null) {
    newStreak = 1;
  } else {
    const last = new Date(lastCompletionDate);
    const now = new Date(today);
    const diffDays = Math.round((now.getTime() - last.getTime()) / 86400000);
    newStreak = diffDays === 1 ? currentStreak + 1 : 1;
  }

  return {
    newStreak,
    alreadyDoneToday: false,
    streakBonusDay: newStreak > 0 && newStreak % 7 === 0,
  };
}
