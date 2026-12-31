// Tudo que define a aparência do herói. É sempre grátis e pode mudar quando quiser.
import type { DevClass } from './types';

export interface Body {
  race: string; height: number; weight: number; muscle: number; skin: string; head: string;
  hair: string; hairColor: string; eyes: string; eyeColor: string; brows: string; mouth: string; beard: string; mark: string; mood: string;
}
type Opt = { key: string; name: string; color?: string };
const o = (key: string, name: string, color?: string): Opt => ({ key, name, color });

export const RACES = [o('human', 'Humano'), o('elf', 'Elfo'), o('orc', 'Orc'), o('infernal', 'Infernal'), o('feline', 'Felino'), o('robot', 'Androide')];
export const SKINS = [
  o('s1', 'Porcelana', '#ffe0cf'), o('s2', 'Rosada', '#f7c9ad'), o('s3', 'Areia', '#eab58c'), o('s4', 'Mel', '#d99a66'), o('s5', 'Caramelo', '#c07f4d'), o('s6', 'Canela', '#a3663a'), o('s7', 'Castanha', '#83502f'), o('s8', 'Café', '#653a23'), o('s9', 'Cacau', '#4a2a1b'), o('s10', 'Ébano', '#331d15'),
  o('f1', 'Musgo', '#7fa860'), o('f2', 'Oceano', '#5aa7d6'), o('f3', 'Lilás', '#a78be0'), o('f4', 'Brasa', '#d1503f'), o('f5', 'Menta', '#7fe0b8'), o('f6', 'Cromo', '#aab2cc'),
];
export const HEADS = [o('round', 'Redondo'), o('oval', 'Oval'), o('square', 'Quadrado'), o('heart', 'Coração')];
export const HAIRS = [
  o('messy', 'Bagunçado'), o('side', 'Penteado'), o('buzz', 'Raspado'), o('bald', 'Careca'), o('spiky', 'Espetado'), o('mohawk', 'Moicano'), o('undercut', 'Undercut'), o('curly', 'Cacheado'), o('afro', 'Black power'),
  o('dreads', 'Dreads'), o('bob', 'Chanel'), o('long', 'Comprido'), o('ponytail', 'Rabo de cavalo'), o('bun', 'Coque'), o('braids', 'Tranças'), o('buns', 'Dois coques'),
];
export const HAIR_COLORS = [o('h1', 'Preto', '#17131c'), o('h2', 'Café', '#3a2118'), o('h3', 'Castanho', '#6a3c22'), o('h4', 'Mel', '#a8682f'), o('h5', 'Loiro', '#e3b256'), o('h6', 'Platina', '#efe6d2'), o('h7', 'Ruivo', '#c24a1f'), o('h8', 'Grisalho', '#8d93a6'), o('h9', 'Rosa', '#ff6fb5'), o('h10', 'Roxo', '#7d4be0'), o('h11', 'Azul', '#2f7bff'), o('h12', 'Verde', '#1fd17c')];
export const EYES = [o('round', 'Atento'), o('soft', 'Sereno'), o('sharp', 'Afiado'), o('sleepy', 'Sono'), o('big', 'Enorme'), o('lash', 'Cílios')];
export const EYE_COLORS = [o('e1', 'Castanho', '#7a4320'), o('e2', 'Mel', '#c98a2b'), o('e3', 'Verde', '#2f9e5b'), o('e4', 'Azul', '#2f86e0'), o('e5', 'Cinza', '#7d8aa8'), o('e6', 'Violeta', '#8d4be8'), o('e7', 'Vermelho', '#e0344a'), o('e8', 'Neon', '#00ff88')];
export const BROWS = [o('soft', 'Leve'), o('thick', 'Grossa'), o('angry', 'Brava'), o('worried', 'Preocupada'), o('slit', 'Com risca')];
export const MOUTHS = [o('smile', 'Sorriso'), o('grin', 'Sorrisão'), o('smirk', 'De lado'), o('flat', 'Séria'), o('cat', 'De gato')];
export const BEARDS = [o('none', 'Sem barba'), o('stubble', 'Por fazer'), o('goatee', 'Cavanhaque'), o('mustache', 'Bigode'), o('full', 'Cheia'), o('long', 'De mago')];
export const MARKS = [o('none', 'Nada'), o('freckles', 'Sardas'), o('scar', 'Cicatriz'), o('war', 'Pintura'), o('mole', 'Pinta'), o('circuit', 'Circuito'), o('bandaid', 'Curativo')];
export const MOODS = [o('calm', 'Tranquilo'), o('proud', 'Confiante'), o('hyper', 'Elétrico'), o('tired', 'Com sono')];
export const BODY_OPTIONS = { race: RACES, skin: SKINS, head: HEADS, hair: HAIRS, hairColor: HAIR_COLORS, eyes: EYES, eyeColor: EYE_COLORS, brows: BROWS, mouth: MOUTHS, beard: BEARDS, mark: MARKS, mood: MOODS } as const;
export const colorOf = (list: readonly Opt[], key: string) => (list.find(x => x.key === key) ?? list[0]).color!;

export const BODY: Body = { race: 'human', height: 0.5, weight: 0.4, muscle: 0.3, skin: 's3', head: 'round', hair: 'messy', hairColor: 'h3', eyes: 'round', eyeColor: 'e1', brows: 'soft', mouth: 'smile', beard: 'none', mark: 'none', mood: 'calm' };

/** Aceita qualquer coisa vinda de um save e devolve um corpo válido. */
export function reviveBody(x: unknown): Body {
  const b = (x && typeof x === 'object' ? x : {}) as Partial<Record<keyof Body, unknown>>; const n = { ...BODY }; const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : d);
  n.height = num(b.height, BODY.height); n.weight = num(b.weight, BODY.weight); n.muscle = num(b.muscle, BODY.muscle);
  for (const k of Object.keys(BODY_OPTIONS) as (keyof typeof BODY_OPTIONS)[]) if (BODY_OPTIONS[k].some(q => q.key === b[k])) n[k] = b[k] as string; return n;
}
/** O dado: sorteia um herói coerente (raça puxa o tom de pele). */
export function randomBody(r: () => number = Math.random): Body {
  const pick = (l: readonly Opt[]) => l[Math.floor(r() * l.length)].key; const race = r() < 0.45 ? 'human' : pick(RACES); const human = SKINS.slice(0, 10);
  const skin = race === 'orc' ? (r() < 0.7 ? 'f1' : 'f5') : race === 'infernal' ? (r() < 0.5 ? 'f4' : 'f3') : race === 'robot' ? 'f6' : pick(human);
  return { race, height: r(), weight: r() * 0.9, muscle: r(), skin, head: pick(HEADS), hair: pick(HAIRS), hairColor: pick(HAIR_COLORS), eyes: pick(EYES), eyeColor: pick(EYE_COLORS), brows: pick(BROWS), mouth: pick(MOUTHS), beard: r() < 0.6 ? 'none' : pick(BEARDS), mark: r() < 0.5 ? 'none' : pick(MARKS), mood: pick(MOODS) };
}

export interface ClassDef { name: string; short: string; blurb: string; perk: string; color: string; ranks: [string, string, string]; weapon: string }
export const CLASSES: Record<DevClass, ClassDef> = {
  frontend: { name: 'Mago do Frontend', short: 'Mago', color: '#b06bff', weapon: 'Cajado do cursor', blurb: 'Faz mágica com três linhas de CSS.', perk: 'Todo 4º golpe é crítico e vale o dobro', ranks: ['Aprendiz de Pixels', 'Mago do Frontend', 'Arquimago da Interface'] },
  backend: { name: 'Guerreiro do Backend', short: 'Guerreiro', color: '#ff5a4d', weapon: 'Espada e escudo de dados', blurb: 'Bate pouco, bate pesado.', perk: 'Hábitos difíceis dão 30% mais dano', ranks: ['Escudeiro de API', 'Guerreiro do Backend', 'Senhor dos Servidores'] },
  devops: { name: 'Paladino DevOps', short: 'Paladino', color: '#ffc93c', weapon: 'Martelo de deploy', blurb: 'Constância vira força.', perk: 'Cada dia seguido dá 2% de dano, até 30%', ranks: ['Noviço do Pipeline', 'Paladino DevOps', 'Guardião do Uptime'] },
  security: { name: 'Ladino da Segurança', short: 'Ladino', color: '#00ff88', weapon: 'Adagas de chave', blurb: 'Entra antes de alguém notar.', perk: 'O primeiro golpe do dia é crítico e vale o dobro', ranks: ['Script Kiddie', 'Ladino da Segurança', 'Sombra Zero-Day'] },
  data: { name: 'Vidente de Dados', short: 'Vidente', color: '#4fdcff', weapon: 'Orbe preditivo', blurb: 'Já sabia que você ia escolher esta.', perk: 'Cada hábito já feito no dia dá 10% de dano, até 50%', ranks: ['Leitor de Planilhas', 'Vidente de Dados', 'Oráculo do Big Data'] },
  mobile: { name: 'Arqueiro Mobile', short: 'Arqueiro', color: '#8fe04a', weapon: 'Arco responsivo', blurb: 'Leve, rápido e cabe no bolso.', perk: 'Hábitos fáceis dão 60% mais dano', ranks: ['Batedor de Tela', 'Arqueiro Mobile', 'Mestre dos Dois Mundos'] },
  qa: { name: 'Caçador de Bugs', short: 'Caçador', color: '#ff9a3c', weapon: 'Lupa de batalha', blurb: 'Se quebrou, foi ele que achou.', perk: 'Chefe com menos de 40% de vida leva 50% mais dano', ranks: ['Clicador Curioso', 'Caçador de Bugs', 'Terror da Produção'] },
  indie: { name: 'Bardo Indie', short: 'Bardo', color: '#ff6fb5', weapon: 'Keytar encantada', blurb: 'Faz tudo sozinho, e ainda canta.', perk: 'Tarefas avulsas dão o dobro de dano', ranks: ['Artista de Garagem', 'Bardo Indie', 'Lenda do Side Project'] },
};
export const CLASS_KEYS = Object.keys(CLASSES) as DevClass[];
/** Promoção: nível 5 e nível 12, como as classes que evoluem nos RPGs clássicos. */
export const rankOf = (level: number) => (level >= 12 ? 2 : level >= 5 ? 1 : 0) as 0 | 1 | 2;
export const RANK_LEVEL = [1, 5, 12] as const;
export const outfitOf = (c: DevClass) => `set_${c}`;
export const hatOf = (c: DevClass) => `hat_${c}`;
