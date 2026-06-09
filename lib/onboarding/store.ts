import { DevLevel } from '@/lib/game/types';

interface OnboardingData {
  goals: string[];
  devLevel: DevLevel | null;
}

let data: OnboardingData = { goals: [], devLevel: null };

export const onboardingStore = {
  setGoals: (goals: string[]) => { data.goals = goals; },
  setDevLevel: (level: DevLevel) => { data.devLevel = level; },
  getData: () => ({ ...data }),
  reset: () => { data = { goals: [], devLevel: null }; },
};
