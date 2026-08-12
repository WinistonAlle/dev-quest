import type { Question } from './questions';

// Estrutura das respostas e a tradução delas para as colunas de `profiles`.
// O mapeamento pro banco vive aqui, num lugar só: a tela não conhece nome de
// coluna, e o teste cobre a conversão sem precisar de Supabase.

export interface Answers {
  goals: string[];
  dev_level: string | null;
  blocker: string | null;
  duration: string | null;
  abandoned: string | null;
  costs: string[];
  daily_minutes: string | null;
  goal_90d: string | null;
}

const MULTI_IDS = ['goals', 'costs'] as const;
type MultiId = (typeof MULTI_IDS)[number];

function isMulti(id: string): id is MultiId {
  return (MULTI_IDS as readonly string[]).includes(id);
}

export function emptyAnswers(): Answers {
  return {
    goals: [],
    dev_level: null,
    blocker: null,
    duration: null,
    abandoned: null,
    costs: [],
    daily_minutes: null,
    goal_90d: null,
  };
}

/** Retorna uma cópia — nunca muta. Em multi, escolher de novo desmarca. */
export function selectOption(answers: Answers, question: Question, key: string): Answers {
  if (isMulti(question.id)) {
    const current = answers[question.id];
    const next = current.includes(key)
      ? current.filter(k => k !== key)
      : [...current, key];
    return { ...answers, [question.id]: next };
  }
  return { ...answers, [question.id]: key };
}

export function isAnswered(answers: Answers, question: Question): boolean {
  if (isMulti(question.id)) return answers[question.id].length > 0;
  return answers[question.id] !== null;
}

export interface ProfilePatch {
  onboarding_goals: string[];
  onboarding_dev_level: string | null;
  onboarding_blocker: string | null;
  onboarding_duration: string | null;
  onboarding_abandoned: string | null;
  onboarding_costs: string[];
  onboarding_daily_minutes: number | null;
  onboarding_goal_90d: string | null;
  onboarding_step: number;
}

export function answersToProfilePatch(answers: Answers, step: number): ProfilePatch {
  return {
    onboarding_goals: answers.goals,
    onboarding_dev_level: answers.dev_level,
    onboarding_blocker: answers.blocker,
    onboarding_duration: answers.duration,
    onboarding_abandoned: answers.abandoned,
    onboarding_costs: answers.costs,
    onboarding_daily_minutes: answers.daily_minutes === null ? null : Number(answers.daily_minutes),
    onboarding_goal_90d: answers.goal_90d,
    onboarding_step: step,
  };
}
