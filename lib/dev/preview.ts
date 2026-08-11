// Modo preview: entra no app sem autenticar, com dados de demonstração.
// Serve para olhar a interface (home, cena, stats) sem precisar de conta.
//
// Liga com EXPO_PUBLIC_PREVIEW=1 no .env.local e SÓ funciona em dev (__DEV__).
// A dupla trava é de propósito: mesmo que a variável escape para um build de
// produção, o modo continua desligado — senão isto viraria um bypass de login
// de verdade, publicado.
//
// Nada aqui toca o Supabase: os hooks devolvem estes objetos e não consultam.

import type { Achievement, Habit, Item, Profile, Slot, Todo } from '@/lib/game/types';

export const PREVIEW =
  __DEV__ && process.env.EXPO_PUBLIC_PREVIEW === '1';

export const PREVIEW_USER_ID = 'preview-user';

// --- Sessão de preview -------------------------------------------------------
// A sessão sintética não nasce ligada: quem liga é o botão ENTRAR da tela de
// login. Sem isso o preview pulava a landing e a própria tela de login (os
// guards viam sessão e redirecionavam direto pra /home), e não dava pra revisar
// o fluxo de entrada — que é justamente a parte que um visitante vê primeiro.

const PREVIEW_SESSION_KEY = 'habitexe.preview-session';

const store: Storage | null =
  typeof window !== 'undefined' && window.localStorage ? window.localStorage : null;

// Sobrevive ao refresh no web; no nativo vive só em memória.
let active = PREVIEW && store?.getItem(PREVIEW_SESSION_KEY) === '1';

const listeners = new Set<() => void>();

export const isPreviewSessionActive = () => active;

function setActive(next: boolean) {
  if (!PREVIEW || active === next) return;
  active = next;
  if (next) store?.setItem(PREVIEW_SESSION_KEY, '1');
  else store?.removeItem(PREVIEW_SESSION_KEY);
  listeners.forEach((fn) => fn());
}

/** Entra no app com o usuário de demonstração (só em modo preview). */
export const startPreviewSession = () => setActive(true);

/** Sai do app e volta pra landing (só em modo preview). */
export const endPreviewSession = () => setActive(false);

export function subscribePreviewSession(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export const PREVIEW_PROFILE: Profile = {
  id: PREVIEW_USER_ID,
  username: 'dev_preview',
  level: 7,
  xp: 640,
  coins: 1280,
  streak_days: 12,
  last_completion_date: new Date().toISOString().slice(0, 10),
  onboarding_goals: ['consistencia', 'foco'],
  onboarding_dev_level: 'mid_senior',
  onboarding_completed: true,
  is_plus: false,
  created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 45).toISOString(),
};

const habit = (
  id: string,
  name: string,
  difficulty: Habit['difficulty'],
  current_streak: number,
): Habit => ({
  id,
  user_id: PREVIEW_USER_ID,
  name,
  frequency: 'daily',
  difficulty,
  current_streak,
  longest_streak: Math.max(current_streak, 14),
  is_active: true,
  created_at: new Date().toISOString(),
});

export const PREVIEW_HABITS: Habit[] = [
  habit('p1', 'Commit diário', 'medium', 12),
  habit('p2', 'Ler documentação', 'easy', 5),
  habit('p3', 'Exercitar 30min', 'hard', 3),
  habit('p4', 'Estudar algoritmos', 'medium', 8),
];

/** Um já concluído hoje, para mostrar os dois estados do card na home. */
export const PREVIEW_COMPLETED_TODAY = ['p2'];

/** Só itens com sprite registrado em spriteAssets.ts — senão cai no fallback. */
export const PREVIEW_EQUIPPED = new Map<Slot, string>([
  ['desk', 'desk_basic'],
  ['chair', 'chair_gamer'],
  ['monitor', 'monitor_crt'],
  ['keyboard', 'keyboard_membrane'],
  ['peripherals', 'periph_simple_mouse'],
  ['environment', 'env_messy'],
  ['window', 'window_round'],
]);

const todo = (id: string, name: string, difficulty: Todo['difficulty']): Todo => ({
  id,
  user_id: PREVIEW_USER_ID,
  name,
  difficulty,
  is_completed: false,
  completed_at: null,
  created_at: new Date().toISOString(),
});

export const PREVIEW_TODOS: Todo[] = [
  todo('t1', 'Revisar PR do time', 'medium'),
  todo('t2', 'Atualizar dependências', 'easy'),
  todo('t3', 'Migrar autenticação para OAuth', 'hard'),
];

// Espelha o catálogo de 002_seed_items.sql, com os asset_key reais — assim a
// loja mostra sprite onde existe e o fallback onde ainda falta, que é a
// situação de verdade hoje.
const item = (
  id: string, name: string, slot: Slot, price_coins: number,
  required_level: number, asset_key: string, is_plus = false,
): Item => ({
  id, name, slot, item_type: 'setup', price_coins, required_level,
  is_plus, asset_key, sort_order: 0,
});

export const PREVIEW_ITEMS: Item[] = [
  item('i1', 'Monitor CRT', 'monitor', 0, 1, 'monitor_crt'),
  item('i2', 'Monitor Ultrawide', 'monitor', 250, 5, 'monitor_ultrawide'),
  item('i3', 'Teclado Membrana', 'keyboard', 0, 1, 'keyboard_membrane'),
  item('i4', 'Teclado Mecânico', 'keyboard', 150, 3, 'keyboard_mechanical'),
  item('i5', 'Teclado RGB', 'keyboard', 300, 6, 'keyboard_custom_rgb', true),
  item('i6', 'Cadeira Simples', 'chair', 0, 1, 'chair_simple'),
  item('i7', 'Cadeira Gamer', 'chair', 120, 3, 'chair_gamer'),
  item('i8', 'Herman Miller', 'chair', 400, 8, 'chair_herman_miller', true),
  item('i9', 'Mesa Básica', 'desk', 0, 1, 'desk_basic'),
  item('i10', 'Mesa Standing', 'desk', 220, 5, 'desk_standing'),
  item('i11', 'Mouse Simples', 'peripherals', 0, 1, 'periph_simple_mouse'),
  item('i12', 'Stream Deck', 'peripherals', 260, 6, 'periph_stream_deck'),
  item('i13', 'Ambiente Bagunçado', 'environment', 0, 1, 'env_messy'),
  item('i14', 'Planta', 'environment', 80, 2, 'env_plant'),
  item('i15', 'Janela Redonda', 'window', 50, 1, 'window_round'),
  item('i16', 'Janela Panorâmica', 'window', 180, 3, 'window_panoramic'),
];

/** IDs já comprados — cobre os três estados do card: equipado, equipar, comprar. */
export const PREVIEW_OWNED = ['i1', 'i3', 'i7', 'i9', 'i11', 'i13', 'i15'];

const ach = (id: string, key: string, name: string, description: string): Achievement => ({
  id, key, name, description, badge_asset_key: `badge_${key}`,
});

export const PREVIEW_ACHIEVEMENTS: Achievement[] = [
  ach('a1', 'first_commit', 'Primeiro Commit', 'Complete seu primeiro hábito'),
  ach('a2', 'code_streak', 'Code Streak', 'Mantenha um streak de 7 dias'),
  ach('a3', 'senior_dev', 'Senior Dev', 'Alcance o nível 10'),
  ach('a4', 'no_days_off', 'No Days Off', 'Mantenha um streak de 30 dias'),
  ach('a5', 'big_brain', 'Big Brain', 'Complete 100 to-dos'),
  ach('a6', 'setup_master', 'Setup Master', 'Compre um item de cada categoria'),
  ach('a7', 'early_adopter', 'Early Adopter', 'Um dos primeiros 500 usuários'),
  ach('a8', 'dark_mode_gang', 'Dark Mode Gang', 'Ative um tema exclusivo'),
  ach('a9', 'full_stack', 'Full Stack', 'Hábitos ativos em 3 categorias'),
];

export const PREVIEW_UNLOCKED = ['a1', 'a2', 'a7'];
