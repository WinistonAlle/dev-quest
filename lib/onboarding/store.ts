import { emptyAnswers, type Answers } from './answers';

// Store em memória do fluxo de onboarding (módulo singleton, sem Context nem
// Zustand — os dados só precisam sobreviver entre as telas do fluxo).
//
// A gravação no Supabase acontece a cada passo, na própria tela: esta store é
// só o espelho local do que já foi respondido.

let answers: Answers = emptyAnswers();
let step = 0;

export const onboardingStore = {
  get: (): Answers => ({ ...answers }),
  set: (next: Answers) => { answers = next; },
  getStep: () => step,
  setStep: (n: number) => { step = n; },
  reset: () => { answers = emptyAnswers(); step = 0; },
};
