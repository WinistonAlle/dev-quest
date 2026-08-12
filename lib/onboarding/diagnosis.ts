import type { Answers } from './answers';
import { suggestHabits } from './suggest';

// Devolve pra pessoa o que ela acabou de dizer, com um veredito específico
// para a trava dela. O teste garante que as quatro travas produzem textos
// distintos: diagnóstico genérico é horóscopo, e horóscopo não converte.

export interface DiagnosisLine {
  label: string;
  value: string;
}

export interface Diagnosis {
  pattern: string;
  lines: DiagnosisLine[];
  verdict: string[];
  planSummary: string;
}

const BY_BLOCKER: Record<string, { pattern: string; verdict: string[] }> = {
  quit_week1: {
    pattern: 'ABANDONO NA SEGUNDA SEMANA',
    verdict: [
      'voce nao tem problema de disciplina.',
      'voce tem problema de retorno visivel.',
      'listas de tarefas nao devolvem nada — por isso',
      'as anteriores nao sobreviveram a novidade.',
    ],
  },
  forget: {
    pattern: 'PERDA POR CONTEXTO',
    verdict: [
      'voce nao esquece por falta de vontade.',
      'voce esquece porque o habito nao tem ancora.',
      'um habito que depende de lembrar compete com',
      'o dia inteiro — e perde todos os dias.',
    ],
  },
  weekend: {
    pattern: 'QUEBRA DE CICLO NO FIM DE SEMANA',
    verdict: [
      'seu problema nao e constancia, e rigidez.',
      'meta diaria transforma sabado em fracasso',
      'programado. seu plano comeca semanal:',
      'o fim de semana deixa de ser uma ameaca.',
    ],
  },
  no_progress: {
    pattern: 'ESFORCO SEM SINAL DE AVANCO',
    verdict: [
      'voce faz o trabalho e nao ve o resultado.',
      'checkbox marcado some no dia seguinte.',
      'aqui cada conclusao muda alguma coisa que',
      'fica na tela — e que voce perde se parar.',
    ],
  },
};

const UNKNOWN = {
  pattern: 'PERFIL INCOMPLETO',
  verdict: [
    'voce pulou a pergunta mais importante,',
    'entao o plano abaixo e o ponto de partida',
    'padrao. da pra ajustar tudo depois.',
  ],
};

const DURATION_LABEL: Record<string, string> = {
  weeks: 'ALGUMAS SEMANAS',
  months: 'ALGUNS MESES',
  over_year: 'MAIS DE UM ANO',
  always: 'DESDE SEMPRE',
};

const ABANDONED_LABEL: Record<string, string> = {
  none: 'NENHUM',
  one_two: '1 OU 2',
  three_plus: '3 OU MAIS',
  lost_count: 'PERDI A CONTA',
};

export function buildDiagnosis(answers: Answers): Diagnosis {
  const base = (answers.blocker && BY_BLOCKER[answers.blocker]) || UNKNOWN;

  const lines: DiagnosisLine[] = [
    { label: 'padrao identificado', value: base.pattern },
  ];

  if (answers.duration && DURATION_LABEL[answers.duration]) {
    lines.push({ label: 'tentando resolver isso ha', value: DURATION_LABEL[answers.duration] });
  }
  if (answers.abandoned && ABANDONED_LABEL[answers.abandoned]) {
    lines.push({ label: 'metodos abandonados', value: ABANDONED_LABEL[answers.abandoned] });
  }
  if (answers.daily_minutes) {
    lines.push({ label: 'tempo real disponivel', value: `${answers.daily_minutes} MIN/DIA` });
  }

  const habits = suggestHabits(answers);
  const minutes = answers.daily_minutes ?? '15';
  const cadence = habits[0]?.frequency === 'weekly' ? 'semanal' : 'diario';
  const planSummary = `${habits.length} habitos · ${minutes} min · ${cadence}`;

  return { pattern: base.pattern, lines, verdict: base.verdict, planSummary };
}
