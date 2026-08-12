import { QUESTIONS, TOTAL_STEPS, questionAt } from '@/lib/onboarding/questions';

describe('QUESTIONS', () => {
  it('tem 8 perguntas', () => {
    expect(QUESTIONS).toHaveLength(8);
    expect(TOTAL_STEPS).toBe(8);
  });

  it('não repete id de pergunta', () => {
    const ids = QUESTIONS.map(q => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('não repete key de opção dentro da mesma pergunta', () => {
    for (const q of QUESTIONS) {
      const keys = q.options.map(o => o.key);
      expect(new Set(keys).size).toBe(keys.length);
    }
  });

  it('toda pergunta tem enunciado e ao menos duas opções', () => {
    for (const q of QUESTIONS) {
      expect(q.prompt.length).toBeGreaterThan(0);
      expect(q.options.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('toda opção tem key e label não vazios', () => {
    for (const q of QUESTIONS) {
      for (const o of q.options) {
        expect(o.key.length).toBeGreaterThan(0);
        expect(o.label.length).toBeGreaterThan(0);
      }
    }
  });

  it('questionAt é 1-based e cobre todos os passos sem buraco', () => {
    for (let step = 1; step <= TOTAL_STEPS; step++) {
      expect(questionAt(step)).toBe(QUESTIONS[step - 1]);
    }
  });

  it('questionAt retorna undefined fora do intervalo', () => {
    expect(questionAt(0)).toBeUndefined();
    expect(questionAt(TOTAL_STEPS + 1)).toBeUndefined();
  });
});
