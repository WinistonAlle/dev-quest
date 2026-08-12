// As 8 perguntas do funil, em quatro atos: momentum (1-2), problema (3-5),
// custo (6), compromisso (7-8). A ordem faz parte do design — ver
// docs/superpowers/specs/2026-08-12-onboarding-questionario-oferta-design.md
//
// Isto é CONTEÚDO. Nenhuma lógica mora aqui: reordenar ou reescrever pergunta
// não deve exigir tocar em código de decisão.

export type AnswerId =
  | 'goals'
  | 'dev_level'
  | 'blocker'
  | 'duration'
  | 'abandoned'
  | 'costs'
  | 'daily_minutes'
  | 'goal_90d';

export interface QuestionOption {
  key: string;
  label: string;
  /** linha secundária, opcional */
  hint?: string;
}

export interface Question {
  id: AnswerId;
  type: 'single' | 'multi';
  prompt: string;
  options: QuestionOption[];
}

export const QUESTIONS: Question[] = [
  {
    id: 'goals',
    type: 'multi',
    prompt: 'O QUE VOCE QUER MELHORAR?',
    options: [
      { key: 'learn_coding', label: 'Aprender programacao' },
      { key: 'be_productive', label: 'Ser mais produtivo' },
      { key: 'healthy_habits', label: 'Habitos saudaveis' },
      { key: 'work_life_balance', label: 'Equilibrio trabalho/vida' },
    ],
  },
  {
    id: 'dev_level',
    type: 'single',
    prompt: 'COMO VOCE SE DESCREVE?',
    options: [
      { key: 'junior', label: 'JUNIOR', hint: 'Comecando a carreira' },
      { key: 'mid_senior', label: 'MID / SENIOR', hint: 'Querendo evoluir' },
      { key: 'freelancer', label: 'FREELANCER', hint: 'Por conta propria' },
      { key: 'student', label: 'ESTUDANTE', hint: 'Aprendendo ainda' },
    ],
  },
  {
    id: 'blocker',
    type: 'single',
    prompt: 'ONDE VOCE TRAVA?',
    options: [
      { key: 'quit_week1', label: 'Comeco animado e largo em uma semana' },
      { key: 'forget', label: 'Esqueco no meio da correria' },
      { key: 'weekend', label: 'Fim de semana quebra tudo' },
      { key: 'no_progress', label: 'Faco mas nao vejo progresso' },
    ],
  },
  {
    id: 'duration',
    type: 'single',
    prompt: 'HA QUANTO TEMPO VOCE TENTA RESOLVER ISSO?',
    options: [
      { key: 'weeks', label: 'Algumas semanas' },
      { key: 'months', label: 'Alguns meses' },
      { key: 'over_year', label: 'Mais de um ano' },
      { key: 'always', label: 'Desde sempre' },
    ],
  },
  {
    id: 'abandoned',
    type: 'single',
    prompt: 'QUANTOS APPS OU METODOS VOCE JA LARGOU?',
    options: [
      { key: 'none', label: 'Nenhum, esse e o primeiro' },
      { key: 'one_two', label: '1 ou 2' },
      { key: 'three_plus', label: '3 ou mais' },
      { key: 'lost_count', label: 'Perdi a conta' },
    ],
  },
  {
    id: 'costs',
    type: 'multi',
    prompt: 'O QUE ISSO JA TE CUSTOU?',
    options: [
      { key: 'career', label: 'Vaga ou promocao que nao persegui' },
      { key: 'project', label: 'Projeto pessoal parado ha meses' },
      { key: 'health', label: 'Minha saude' },
      { key: 'time', label: 'Horas que viraram scroll' },
      { key: 'confidence', label: 'Confianca em mim mesmo' },
    ],
  },
  {
    id: 'daily_minutes',
    type: 'single',
    prompt: 'QUANTO TEMPO POR DIA, DE VERDADE?',
    options: [
      { key: '5', label: '5 minutos' },
      { key: '15', label: '15 minutos' },
      { key: '30', label: '30 minutos' },
      { key: '60', label: '1 hora ou mais' },
    ],
  },
  {
    id: 'goal_90d',
    type: 'single',
    prompt: 'DAQUI A 90 DIAS, O QUE VOCE QUER PODER DIZER?',
    options: [
      { key: 'consistent', label: 'Que virei uma pessoa consistente' },
      { key: 'finished_project', label: 'Que terminei aquele projeto' },
      { key: 'ready_for_role', label: 'Que estou pronto pra vaga que eu quero' },
      { key: 'self_care', label: 'Que cuidei de mim sem culpa' },
    ],
  },
];

export const TOTAL_STEPS = QUESTIONS.length;

/** Passo é 1-based (a URL é /onboarding/1). Fora do intervalo retorna undefined. */
export function questionAt(step: number): Question | undefined {
  if (!Number.isInteger(step) || step < 1 || step > TOTAL_STEPS) return undefined;
  return QUESTIONS[step - 1];
}
