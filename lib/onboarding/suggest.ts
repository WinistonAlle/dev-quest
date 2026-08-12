import type { Difficulty, Frequency } from '@/lib/game/types';
import type { Answers } from './answers';

// Hábitos iniciais calibrados pelas respostas.
//
// A pergunta de tempo disponível é o freio de churn do produto: quem entra com
// cinco hábitos difíceis some em quatro dias. Por isso a QUANTIDADE e a
// DIFICULDADE saem dela, e não de quantas metas a pessoa marcou.
//
// A trava declarada decide a FREQUÊNCIA: quem diz que fim de semana quebra
// tudo não deve receber hábito diário, porque o streak dele vai quebrar por
// desenho e o app vai confirmar o fracasso que ele veio resolver.

export interface SuggestedHabit {
  name: string;
  frequency: Frequency;
  difficulty: Difficulty;
}

const HABITS_BY_GOAL: Record<string, string[]> = {
  learn_coding: ['Estudar 30 min', 'Fazer 1 exercicio de algoritmo', 'Ler documentacao', 'Revisar codigo antigo'],
  be_productive: ['Planejar o dia', 'Deep work sem distracoes', 'Revisar tarefas do dia', 'Limpar a caixa de entrada'],
  healthy_habits: ['Exercitar 30 min', 'Beber 2L de agua', 'Dormir 8h', 'Alongar 5 min'],
  work_life_balance: ['Parar no horario', 'Fazer uma pausa longa', 'Tempo offline', 'Sair pra caminhar'],
};

const DEFAULT_GOALS = ['be_productive'];

const BY_MINUTES: Record<string, { count: number; difficulty: Difficulty }> = {
  '5': { count: 1, difficulty: 'easy' },
  '15': { count: 2, difficulty: 'easy' },
  '30': { count: 3, difficulty: 'medium' },
  '60': { count: 4, difficulty: 'hard' },
};

const FALLBACK = { count: 2, difficulty: 'easy' as Difficulty };

export function suggestHabits(answers: Answers): SuggestedHabit[] {
  const { count, difficulty } =
    (answers.daily_minutes && BY_MINUTES[answers.daily_minutes]) || FALLBACK;

  const frequency: Frequency = answers.blocker === 'weekend' ? 'weekly' : 'daily';

  const goals = answers.goals.length > 0 ? answers.goals : DEFAULT_GOALS;

  // Intercala as metas (uma de cada, depois a segunda de cada) para que quem
  // escolheu duas coisas não receba quatro hábitos só da primeira.
  const names: string[] = [];
  const pools = goals.map(g => HABITS_BY_GOAL[g] ?? []);
  for (let round = 0; names.length < count; round++) {
    let addedThisRound = false;
    for (const pool of pools) {
      if (names.length >= count) break;
      const name = pool[round];
      if (name && !names.includes(name)) {
        names.push(name);
        addedThisRound = true;
      }
    }
    if (!addedThisRound) break;
  }

  return names.map(name => ({ name, frequency, difficulty }));
}
