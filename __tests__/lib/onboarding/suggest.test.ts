import { suggestHabits } from '@/lib/onboarding/suggest';
import { emptyAnswers } from '@/lib/onboarding/answers';
import type { Answers } from '@/lib/onboarding/answers';

function build(patch: Partial<Answers> = {}): Answers {
  return { ...emptyAnswers(), ...patch };
}

describe('suggestHabits — quantidade pelo tempo disponível', () => {
  it('5 minutos gera exatamente 1 hábito, e fácil', () => {
    const result = suggestHabits(build({ daily_minutes: '5', goals: ['learn_coding'] }));
    expect(result).toHaveLength(1);
    expect(result[0].difficulty).toBe('easy');
  });

  it('15 minutos gera 2 hábitos fáceis', () => {
    const result = suggestHabits(build({ daily_minutes: '15', goals: ['learn_coding'] }));
    expect(result).toHaveLength(2);
    expect(result.every(h => h.difficulty === 'easy')).toBe(true);
  });

  it('30 minutos gera 3 hábitos médios', () => {
    const result = suggestHabits(build({ daily_minutes: '30', goals: ['learn_coding'] }));
    expect(result).toHaveLength(3);
    expect(result.every(h => h.difficulty === 'medium')).toBe(true);
  });

  it('60 minutos gera 4 hábitos difíceis', () => {
    const result = suggestHabits(build({ daily_minutes: '60', goals: ['learn_coding'] }));
    expect(result).toHaveLength(4);
    expect(result.every(h => h.difficulty === 'hard')).toBe(true);
  });

  it('sem resposta de tempo, assume 2 hábitos fáceis', () => {
    const result = suggestHabits(build({ goals: ['learn_coding'] }));
    expect(result).toHaveLength(2);
    expect(result.every(h => h.difficulty === 'easy')).toBe(true);
  });
});

describe('suggestHabits — frequência pela trava declarada', () => {
  it('quem quebra no fim de semana recebe hábitos semanais', () => {
    const result = suggestHabits(build({ blocker: 'weekend', daily_minutes: '30', goals: ['learn_coding'] }));
    expect(result.every(h => h.frequency === 'weekly')).toBe(true);
  });

  it('as outras travas mantêm hábitos diários', () => {
    for (const blocker of ['quit_week1', 'forget', 'no_progress']) {
      const result = suggestHabits(build({ blocker, daily_minutes: '30', goals: ['learn_coding'] }));
      expect(result.every(h => h.frequency === 'daily')).toBe(true);
    }
  });
});

describe('suggestHabits — nomes vindos das metas', () => {
  it('usa os hábitos da meta escolhida', () => {
    const result = suggestHabits(build({ goals: ['healthy_habits'], daily_minutes: '15' }));
    expect(result.every(h => h.name.length > 0)).toBe(true);
    expect(new Set(result.map(h => h.name)).size).toBe(result.length);
  });

  it('mistura metas quando há mais de uma, sem repetir nome', () => {
    const result = suggestHabits(build({
      goals: ['learn_coding', 'healthy_habits'],
      daily_minutes: '60',
    }));
    expect(new Set(result.map(h => h.name)).size).toBe(result.length);
  });

  it('sem meta escolhida ainda devolve hábitos', () => {
    const result = suggestHabits(build({ daily_minutes: '15' }));
    expect(result).toHaveLength(2);
    expect(result.every(h => h.name.length > 0)).toBe(true);
  });
});
