import type { BossKind, DevClass, Difficulty, Rarity, Slot } from './types';
import { HOME_ITEMS, ROOMS } from './home';
export { RARITY, ROOMS, roomOf } from './home';
import { CLASSES, CLASS_KEYS, hatOf, outfitOf } from './hero';
export { CLASSES };

export interface Item { key: string; name: string; slot: Slot; price: number; level: number; loot?: BossKind; cls?: DevClass; note: string; say?: string }
const i = (key: string, name: string, slot: Slot, price: number, level: number, note: string, loot?: BossKind): Item => ({ key, name, slot, price, level, note, loot });

const HAT: Record<DevClass, string> = { security: 'Capuz com máscara', frontend: 'Headset de gato', backend: 'Chapéu de ronin', devops: 'Capacete espacial', data: 'Óculos de laboratório', mobile: 'Boné para trás', qa: 'Chapéu com mira', indie: 'Fone e visor de luz' };
export const ITEMS: Item[] = [
  i('desk_basic', 'Mesa de pinus', 'desk', 0, 1, 'Quatro pernas e muita esperança.'),
  i('desk_normal', 'Mesa de escritório', 'desk', 120, 2, 'Com gaveta para esconder cabos.'),
  i('desk_waterfall', 'Mesa cascata', 'desk', 420, 5, 'Madeira curvada e LED por baixo.'),
  i('desk_standing', 'Mesa elevatória', 'desk', 680, 8, 'Você vai usar em pé. Um dia.'),
  i('chair_simple', 'Cadeira da cozinha', 'chair', 0, 1, 'Emprestada desde 2019.'),
  i('chair_gamer', 'Cadeira gamer', 'chair', 220, 3, '+10 de confiança. Placebo.'),
  i('chair_herman_miller', 'Cadeira ergonômica', 'chair', 620, 7, 'Suas costas agradecem.'),
  i('monitor_crt', 'Monitor de tubo', 'monitor', 0, 1, 'Aquece o quarto no inverno.'),
  i('monitor_24', 'Monitor 24"', 'monitor', 160, 2, 'Cabe a lista e o vídeo ao lado.'),
  i('monitor_ultrawide', 'Ultrawide curvo', 'monitor', 480, 5, 'Largo o bastante para dois filmes.'),
  i('monitor_triple', 'Setup triplo', 'monitor', 850, 9, 'Um para trabalhar, dois para fingir.'),
  i('keyboard_membrane', 'Teclado de membrana', 'keyboard', 0, 1, 'Silencioso. Triste.'),
  i('keyboard_mechanical', 'Teclado mecânico', 'keyboard', 140, 2, 'O vizinho sabe quando você digita.'),
  i('keyboard_custom_rgb', 'Teclado RGB', 'keyboard', 360, 4, 'Cada tecla é uma balada.'),
  i('periph_simple_mouse', 'Mouse simples', 'peripherals', 0, 1, 'Dois botões e um sonho.'),
  i('periph_gaming_mouse', 'Mouse e deskpad RGB', 'peripherals', 150, 3, 'Desliza que é uma beleza.'),
  i('periph_stream_deck', 'Kit streamer', 'peripherals', 390, 6, 'Microfone e botões que piscam.'),
  i('pc_beige', 'Torre bege', 'pc', 0, 1, 'Turbo desligado.'),
  i('pc_glass', 'Torre de vidro', 'pc', 460, 5, 'Quatro ventoinhas, zero silêncio.'),
  i('window_round', 'Janela redonda', 'window', 0, 1, 'Mostra o céu da sua cidade.'),
  i('window_panoramic', 'Janela panorâmica', 'window', 340, 4, 'A cidade inteira de graça.'),
  i('wall_poster', 'Pôsteres', 'wall', 0, 1, 'Frases que ninguém entende.'),
  i('wall_neon', 'Neon </>', 'wall', 260, 3, 'Ninguém sabe o que é. Fica lindo.'),
  i('env_messy', 'Quarto bagunçado', 'environment', 0, 1, 'A pizza é de terça.'),
  i('env_plant', 'Plantas', 'environment', 180, 2, 'Algo vivo além de você.'),
  i('env_pro_lighting', 'Iluminação pro', 'environment', 520, 6, 'LED no rodapé que muda de cor.'),
  i('pet_duck', 'Pato de borracha', 'pet', 0, 1, 'Ótimo ouvinte.'),
  i('pet_cat', 'Gato laranja', 'pet', 300, 4, 'Vai deitar no teclado.'),
  i('pet_drone', 'Robô flutuante', 'pet', 560, 7, 'Julga em silêncio.'),
  i('outfit_tshirt', 'Camiseta', 'outfit', 0, 1, 'Veio de brinde em algum evento.'), i('outfit_hoodie', 'Moletom', 'outfit', 80, 1, 'O uniforme oficial.'),
  i('outfit_flannel', 'Camisa xadrez', 'outfit', 190, 3, 'Combina com qualquer dia frio.'), i('outfit_hoodie_python', 'Moletom da cobra', 'outfit', 320, 5, 'Quentinho e sem veneno.'),
  i('outfit_pajama', 'Pijama de xadrez', 'outfit', 150, 2, 'Home office levado a sério.'), i('outfit_suit', 'Terno de reunião', 'outfit', 450, 6, 'Da cintura para cima, impecável.'),
  i('outfit_cape', 'Traje de herói', 'outfit', 600, 8, 'Para encarar a segunda-feira.'), i('outfit_astro', 'Traje espacial', 'outfit', 980, 10, 'Longe de qualquer notificação.'),
  i('acc_cap', 'Boné', 'hat', 110, 2, 'Aba reta é opcional.'), i('acc_beanie', 'Gorro de lã', 'hat', 130, 2, 'Veste bem até em 40 graus.'), i('acc_headphones', 'Headset neon', 'hat', 170, 2, 'Não me interrompa.'),
  i('acc_glasses', 'Óculos', 'face', 60, 1, 'Para enxergar longe.'), i('acc_patch', 'Tapa-olho', 'face', 120, 3, 'A história muda toda vez.'), i('acc_mask', 'Máscara ninja', 'face', 210, 4, 'Passa pela cozinha sem ser visto.'), i('acc_shades', 'Óculos pixelados', 'face', 260, 5, 'Tarefa feita. Lide com isso.'), i('acc_vr', 'Visor VR', 'face', 540, 8, 'Outro mundo, mesma cadeira.'),
  i('back_pack', 'Mochila', 'back', 140, 2, 'Carregador, cabo, outro cabo.'), i('back_cape', 'Capa vermelha', 'back', 380, 5, 'Balança sozinha. É de propósito.'), i('back_jet', 'Mochila a jato', 'back', 820, 9, 'Sai da reunião voando.'), i('back_wings', 'Asas', 'back', 1300, 11, 'Para quem já pegou embalo.'),
  ...HOME_ITEMS,
  // só caem de chefe
  i('pet_bug', 'Zumbido domesticado', 'pet', 0, 1, 'Agora só atrapalha quando você deixa.', 'bug'),
  i('wall_clock', 'Relógio do Prazo', 'wall', 0, 1, 'Marca a hora de verdade.', 'deadline'),
  i('wall_floppy', 'Disquete de ouro', 'wall', 0, 1, 'O último backup que funcionou.', 'legacy'),
  i('window_neon', 'Portal neon', 'window', 0, 1, 'As duas metades, enfim de acordo.', 'merge'),
  i('acc_crown', 'Coroa do Foco', 'hat', 0, 1, 'Silêncio total no reino.', 'meeting'),
  i('pc_reactor', 'Núcleo infinito', 'pc', 0, 1, 'Nunca mais trava.', 'panic'),
  i('chair_throne', 'Trono dourado', 'chair', 1500, 12, 'Para quem não falha.'),
  // cada classe chega vestida: de graça ao escolher a classe
  ...CLASS_KEYS.flatMap((c): Item[] => [{ ...i(outfitOf(c), `Traje de ${CLASSES[c].short}`, 'outfit', 0, 1, `Muda no nível 5 e no 12, com a sua classe.`), cls: c }, { ...i(hatOf(c), HAT[c], 'hat', 0, 1, `Parte do traje de ${CLASSES[c].short}.`), cls: c }]),
];
/** O que os itens mais antigos respondem ao toque (os novos trazem a fala em home.ts). */
const SAY: Record<string, string> = { desk_basic: 'nhec', desk_normal: 'cadê o cabo?', desk_waterfall: 'que brilho', desk_standing: 'subindo!', chair_simple: 'crec', chair_gamer: '+10', chair_herman_miller: 'ahhh', chair_throne: 'majestade', monitor_crt: 'bzzz', monitor_24: 'plim', monitor_ultrawide: 'que largura', monitor_triple: 'foco!', keyboard_membrane: 'puf puf', keyboard_mechanical: 'clac clac', keyboard_custom_rgb: 'tuts tuts', periph_simple_mouse: 'clique', periph_gaming_mouse: 'vuuush', periph_stream_deck: 'gravando', pc_beige: 'rrrrr', pc_glass: 'fuuuu', pc_reactor: 'vummm', window_round: 'olha lá fora', window_panoramic: 'que vista', window_neon: 'zuuum', wall_poster: 'inspirador', wall_neon: 'bzzt', wall_clock: 'tique-taque', wall_floppy: 'salvo!', env_messy: 'amanhã eu arrumo', env_plant: 'oi, plantinha', env_pro_lighting: 'luz!', pet_duck: 'quack', pet_cat: 'miau', pet_drone: 'bip bop', pet_bug: 'zzzum' };
for (const x of ITEMS) x.say ??= SAY[x.key];
export const itemOf = (key: string) => ITEMS.find(x => x.key === key);
export const STARTER: Partial<Record<Slot, string>> = {
  desk: 'desk_basic', chair: 'chair_simple', monitor: 'monitor_crt', keyboard: 'keyboard_membrane', peripherals: 'periph_simple_mouse', pc: 'pc_beige', window: 'window_round', wall: 'wall_poster', environment: 'env_messy', pet: 'pet_duck',
  outfit: 'outfit_tshirt',
  ...Object.fromEntries(HOME_ITEMS.filter(x => x.price === 0).map(x => [x.slot, x.key])),
};
/** Os dez cantos originais do quarto: é o que a conquista Decorador pede. */
export const CORE_SLOTS: Slot[] = ['desk', 'monitor', 'keyboard', 'peripherals', 'pc', 'chair', 'window', 'wall', 'environment', 'pet'];
export const ROOM_SLOTS: Slot[] = ROOMS.flatMap(r => r.slots);
export const AVATAR_SLOTS: Slot[] = ['outfit', 'hat', 'face', 'back'];
export const SLOT_LABEL: Record<Slot, string> = { desk: 'mesa', chair: 'cadeira', monitor: 'monitor', keyboard: 'teclado', peripherals: 'periféricos', pc: 'gabinete', window: 'janela', wall: 'parede', environment: 'ambiente', pet: 'mascote', bed: 'cama', rug: 'tapete', lamp: 'luminária', hobby: 'hobby', toy: 'enfeite', sofa: 'sofá', tv: 'tv', table: 'mesinha', art: 'quadro', music: 'som', nook: 'cantinho', play: 'diversão', fridge: 'geladeira', stove: 'fogão', coffee: 'café', food: 'comida', dining: 'mesa de jantar', helper: 'ajudante', train: 'treino', garden: 'jardim', lounge: 'descanso', grill: 'fogo', air: 'no céu', outfit: 'roupa', hat: 'cabeça', face: 'rosto', back: 'costas' };

/** A raridade sai do preço, para a etiqueta nunca mentir. Prêmio de chefe é sempre lendário. */
export function rarityOf(x: Item): Rarity { if (x.loot) return 'lendario'; if (x.cls) return 'incomum'; return x.price < 150 ? 'comum' : x.price < 400 ? 'incomum' : x.price < 900 ? 'raro' : x.price < 1800 ? 'epico' : 'lendario'; }
/** Três itens com desconto por dia, iguais para todo mundo, que mudam à meia-noite. */
export function dealsOf(day: string): Record<string, number> {
  const pool = ITEMS.filter(x => x.price >= 100 && !x.loot && !x.cls); let h = 2166136261; for (const c of day) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const out: Record<string, number> = {}; for (const off of [0.4, 0.3, 0.25]) { let x: Item; do { h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; h = (h + 0x9e3779b9) >>> 0; x = pool[h % pool.length]; } while (out[x.key]); out[x.key] = Math.round(x.price * (1 - off) / 5) * 5; } return out;
}
export const priceOf = (key: string, day: string) => dealsOf(day)[key] ?? itemOf(key)?.price ?? 0;

export interface BossDef { kind: BossKind; name: string; title: string; line: string; loot: string; color: string }
export const BOSSES: BossDef[] = [
  { kind: 'bug', name: 'Zum, a Distração', title: 'só cinco minutinhos de celular', line: '"Olha essa notificação aqui!"', loot: 'pet_bug', color: '#ff4fd8' },
  { kind: 'deadline', name: 'Prazo Final', title: 'era para ontem', line: '"Tique. Taque. Cadê a entrega?"', loot: 'wall_clock', color: '#ff5470' },
  { kind: 'legacy', name: 'Golem do Depois', title: 'feito de tudo que você adiou', line: '"Amanhã a gente vê isso."', loot: 'wall_floppy', color: '#9dff57' },
  { kind: 'merge', name: 'Dupla Indecisão', title: 'duas cabeças, nenhuma razão', line: '"Vai por aqui!" "Não, por ali!"', loot: 'window_neon', color: '#00ff88' },
  { kind: 'meeting', name: 'Reunião Infinita', title: 'podia ser um e-mail', line: '"Alguém está com o microfone aberto."', loot: 'acc_crown', color: '#6f9dff' },
  { kind: 'panic', name: 'Tela Azul', title: 'o fim de tudo que não foi salvo', line: '"Você salvou antes, né?"', loot: 'pc_reactor', color: '#4d9dff' },
];
export const bossOf = (k: BossKind) => BOSSES.find(b => b.kind === k)!;

export const ACHIEVEMENTS: { key: string; name: string; how: string }[] = [
  { key: 'first_commit', name: 'Primeiro Passo', how: 'Conclua seu primeiro hábito' },
  { key: 'code_streak', name: 'Semana Cheia', how: 'Sete dias seguidos' },
  { key: 'no_days_off', name: 'Mês de Ferro', how: 'Trinta dias seguidos' },
  { key: 'senior_dev', name: 'Veterano', how: 'Chegue ao nível 10' },
  { key: 'big_brain', name: 'Resolvedor', how: 'Conclua 100 tarefas' },
  { key: 'hotfix', name: 'Caça ao Chefe', how: 'Derrote seu primeiro chefe' },
  { key: 'exterminador', name: 'Exterminador', how: 'Derrote os seis chefes' },
  { key: 'setup_master', name: 'Decorador', how: 'Compre algo para cada canto do quarto' },
  { key: 'open_house', name: 'Casa Aberta', how: 'Chegue ao nível 8 e abra todos os cômodos' },
  { key: 'collector', name: 'Colecionador', how: 'Tenha 30 itens comprados ou ganhos' },
  { key: 'legendary', name: 'Peça de Museu', how: 'Tenha um item lendário' },
  { key: 'perfect_day', name: 'Dia Perfeito', how: 'Feche um dia com três ou mais hábitos, todos feitos' },
  { key: 'poliglota', name: 'Poliglota', how: 'Jogue com quatro classes diferentes' },
  { key: 'promovido', name: 'Promovido', how: 'Evolua sua classe até a forma final, no nível 12' },
  { key: 'full_stack', name: 'Pau para Toda Obra', how: 'Tenha hábitos fáceis, médios e difíceis' },
];
export const DIFF: Record<Difficulty, { label: string; habit: [number, number]; todo: [number, number]; dmg: number; todoDmg: number }> = {
  easy: { label: 'fácil', habit: [10, 15], todo: [15, 20], dmg: 12, todoDmg: 8 },
  medium: { label: 'médio', habit: [20, 30], todo: [35, 50], dmg: 20, todoDmg: 14 },
  hard: { label: 'difícil', habit: [40, 60], todo: [70, 100], dmg: 34, todoDmg: 24 },
};
export const QUESTS = [
  { key: 'two', name: 'Conclua 2 hábitos', goal: 2, coins: 15 },
  { key: 'hard', name: 'Vença algo difícil', goal: 1, coins: 20 },
  { key: 'todo', name: 'Feche 1 tarefa', goal: 1, coins: 15 },
] as const;
