import {
  emptyAnswers,
  selectOption,
  isAnswered,
  answersToProfilePatch,
} from '@/lib/onboarding/answers';
import { QUESTIONS } from '@/lib/onboarding/questions';

const q = (id: string) => QUESTIONS.find(x => x.id === id)!;

describe('emptyAnswers', () => {
  it('começa com listas vazias e escalares nulos', () => {
    const a = emptyAnswers();
    expect(a.goals).toEqual([]);
    expect(a.costs).toEqual([]);
    expect(a.dev_level).toBeNull();
    expect(a.daily_minutes).toBeNull();
  });
});

describe('selectOption', () => {
  it('single substitui a escolha anterior', () => {
    let a = emptyAnswers();
    a = selectOption(a, q('dev_level'), 'junior');
    a = selectOption(a, q('dev_level'), 'student');
    expect(a.dev_level).toBe('student');
  });

  it('multi acumula escolhas', () => {
    let a = emptyAnswers();
    a = selectOption(a, q('goals'), 'learn_coding');
    a = selectOption(a, q('goals'), 'be_productive');
    expect(a.goals).toEqual(['learn_coding', 'be_productive']);
  });

  it('multi alterna: escolher de novo remove', () => {
    let a = emptyAnswers();
    a = selectOption(a, q('goals'), 'learn_coding');
    a = selectOption(a, q('goals'), 'learn_coding');
    expect(a.goals).toEqual([]);
  });

  it('não muta o objeto recebido', () => {
    const a = emptyAnswers();
    const b = selectOption(a, q('goals'), 'learn_coding');
    expect(a.goals).toEqual([]);
    expect(b).not.toBe(a);
  });
});

describe('isAnswered', () => {
  it('multi exige ao menos uma escolha', () => {
    let a = emptyAnswers();
    expect(isAnswered(a, q('goals'))).toBe(false);
    a = selectOption(a, q('goals'), 'learn_coding');
    expect(isAnswered(a, q('goals'))).toBe(true);
  });

  it('single exige valor não nulo', () => {
    let a = emptyAnswers();
    expect(isAnswered(a, q('dev_level'))).toBe(false);
    a = selectOption(a, q('dev_level'), 'junior');
    expect(isAnswered(a, q('dev_level'))).toBe(true);
  });
});

describe('answersToProfilePatch', () => {
  it('converte daily_minutes de string para número', () => {
    let a = emptyAnswers();
    a = selectOption(a, q('daily_minutes'), '30');
    expect(answersToProfilePatch(a, 7).onboarding_daily_minutes).toBe(30);
  });

  it('mantém daily_minutes nulo quando não respondido', () => {
    expect(answersToProfilePatch(emptyAnswers(), 1).onboarding_daily_minutes).toBeNull();
  });

  it('carrega o passo informado', () => {
    expect(answersToProfilePatch(emptyAnswers(), 5).onboarding_step).toBe(5);
  });

  it('mapeia todas as respostas para as colunas do banco', () => {
    let a = emptyAnswers();
    a = selectOption(a, q('goals'), 'learn_coding');
    a = selectOption(a, q('dev_level'), 'junior');
    a = selectOption(a, q('blocker'), 'weekend');
    a = selectOption(a, q('duration'), 'over_year');
    a = selectOption(a, q('abandoned'), 'three_plus');
    a = selectOption(a, q('costs'), 'career');
    a = selectOption(a, q('goal_90d'), 'consistent');

    expect(answersToProfilePatch(a, 8)).toEqual({
      onboarding_goals: ['learn_coding'],
      onboarding_dev_level: 'junior',
      onboarding_blocker: 'weekend',
      onboarding_duration: 'over_year',
      onboarding_abandoned: 'three_plus',
      onboarding_costs: ['career'],
      onboarding_daily_minutes: null,
      onboarding_goal_90d: 'consistent',
      onboarding_step: 8,
    });
  });
});
