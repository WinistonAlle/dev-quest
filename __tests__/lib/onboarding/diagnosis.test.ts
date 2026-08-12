import { buildDiagnosis } from '@/lib/onboarding/diagnosis';
import { emptyAnswers } from '@/lib/onboarding/answers';
import type { Answers } from '@/lib/onboarding/answers';

const BLOCKERS = ['quit_week1', 'forget', 'weekend', 'no_progress'];

function build(patch: Partial<Answers> = {}): Answers {
  return { ...emptyAnswers(), ...patch };
}

describe('buildDiagnosis', () => {
  it('cada trava produz um padrão diferente', () => {
    const patterns = BLOCKERS.map(b => buildDiagnosis(build({ blocker: b })).pattern);
    expect(new Set(patterns).size).toBe(BLOCKERS.length);
  });

  it('cada trava produz um veredito diferente', () => {
    const verdicts = BLOCKERS.map(b => buildDiagnosis(build({ blocker: b })).verdict.join(' '));
    expect(new Set(verdicts).size).toBe(BLOCKERS.length);
  });

  it('nenhum veredito é vazio', () => {
    for (const b of BLOCKERS) {
      const d = buildDiagnosis(build({ blocker: b }));
      expect(d.verdict.length).toBeGreaterThan(0);
      expect(d.verdict.every(line => line.trim().length > 0)).toBe(true);
    }
  });

  it('reflete a duração declarada nas linhas', () => {
    const d = buildDiagnosis(build({ blocker: 'forget', duration: 'over_year' }));
    const line = d.lines.find(l => l.label.includes('tentando'));
    expect(line?.value).toBe('MAIS DE UM ANO');
  });

  it('reflete os métodos abandonados', () => {
    const d = buildDiagnosis(build({ blocker: 'forget', abandoned: 'three_plus' }));
    const line = d.lines.find(l => l.label.includes('abandonados'));
    expect(line?.value).toBe('3 OU MAIS');
  });

  it('reflete o tempo disponível', () => {
    const d = buildDiagnosis(build({ blocker: 'forget', daily_minutes: '15' }));
    const line = d.lines.find(l => l.label.includes('disponivel'));
    expect(line?.value).toBe('15 MIN/DIA');
  });

  it('omite a linha quando a resposta não existe', () => {
    const d = buildDiagnosis(build({ blocker: 'forget' }));
    expect(d.lines.find(l => l.label.includes('tentando'))).toBeUndefined();
  });

  it('o resumo do plano cita a quantidade de hábitos gerada', () => {
    const d = buildDiagnosis(build({ blocker: 'forget', daily_minutes: '30', goals: ['learn_coding'] }));
    expect(d.planSummary).toContain('3 habitos');
    expect(d.planSummary).toContain('30 min');
  });

  it('sem trava respondida ainda devolve um diagnóstico utilizável', () => {
    const d = buildDiagnosis(build());
    expect(d.pattern.length).toBeGreaterThan(0);
    expect(d.verdict.length).toBeGreaterThan(0);
  });
});
