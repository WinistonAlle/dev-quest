import type { BossKind, DevClass, Difficulty, Slot } from './types';
import { CLASSES, CLASS_KEYS, hatOf, outfitOf } from './hero';
export { CLASSES };

export interface Item { key: string; name: string; slot: Slot; price: number; level: number; loot?: BossKind; cls?: DevClass; note: string }
const i = (key: string, name: string, slot: Slot, price: number, level: number, note: string, loot?: BossKind): Item => ({ key, name, slot, price, level, note, loot });

const HAT: Record<DevClass, string> = { frontend: 'Chapéu de mago', backend: 'Elmo de crista', devops: 'Elmo alado', security: 'Capuz', data: 'Diadema', mobile: 'Chapéu de pena', qa: 'Chapéu com lentes', indie: 'Boina com pluma' };
export const ITEMS: Item[] = [
  i('desk_basic', 'Mesa de pinus', 'desk', 0, 1, 'Quatro pernas e muita esperança.'),
  i('desk_normal', 'Mesa de escritório', 'desk', 120, 2, 'Com gaveta para esconder cabos.'),
  i('desk_waterfall', 'Mesa cascata', 'desk', 420, 5, 'Madeira curvada e LED por baixo.'),
  i('desk_standing', 'Mesa elevatória', 'desk', 680, 8, 'Você vai usar em pé. Um dia.'),
  i('chair_simple', 'Cadeira da cozinha', 'chair', 0, 1, 'Emprestada desde 2019.'),
  i('chair_gamer', 'Cadeira gamer', 'chair', 220, 3, '+10 de confiança. Placebo.'),
  i('chair_herman_miller', 'Cadeira ergonômica', 'chair', 620, 7, 'Suas costas agradecem.'),
  i('monitor_crt', 'Monitor de tubo', 'monitor', 0, 1, 'Aquece o quarto no inverno.'),
  i('monitor_24', 'Monitor 24"', 'monitor', 160, 2, 'Cabe o código e a documentação.'),
  i('monitor_ultrawide', 'Ultrawide curvo', 'monitor', 480, 5, 'Linhas de 200 colunas, sem culpa.'),
  i('monitor_triple', 'Setup triplo', 'monitor', 850, 9, 'Um para codar, um para o log.'),
  i('keyboard_membrane', 'Teclado de membrana', 'keyboard', 0, 1, 'Silencioso. Triste.'),
  i('keyboard_mechanical', 'Teclado mecânico', 'keyboard', 140, 2, 'O vizinho sabe quando você coda.'),
  i('keyboard_custom_rgb', 'Teclado RGB', 'keyboard', 360, 4, 'Cada tecla é uma balada.'),
  i('periph_simple_mouse', 'Mouse simples', 'peripherals', 0, 1, 'Dois botões e um sonho.'),
  i('periph_gaming_mouse', 'Mouse e deskpad RGB', 'peripherals', 150, 3, 'Desliza que é uma beleza.'),
  i('periph_stream_deck', 'Kit streamer', 'peripherals', 390, 6, 'Microfone e botões que piscam.'),
  i('pc_beige', 'Torre bege', 'pc', 0, 1, 'Turbo desligado.'),
  i('pc_glass', 'Torre de vidro', 'pc', 460, 5, 'Quatro ventoinhas, zero silêncio.'),
  i('window_round', 'Janela redonda', 'window', 0, 1, 'Mostra o céu da sua cidade.'),
  i('window_panoramic', 'Janela panorâmica', 'window', 340, 4, 'A cidade inteira de graça.'),
  i('wall_poster', 'Pôsteres', 'wall', 0, 1, ':wq é filosofia de vida.'),
  i('wall_neon', 'Neon </>', 'wall', 260, 3, 'Fecha a tag, por favor.'),
  i('env_messy', 'Quarto bagunçado', 'environment', 0, 1, 'A pizza é de terça.'),
  i('env_plant', 'Plantas e tapete', 'environment', 180, 2, 'Algo vivo além do deploy.'),
  i('env_pro_lighting', 'Iluminação pro', 'environment', 520, 6, 'LED no rodapé e luz de canto.'),
  i('pet_duck', 'Pato de borracha', 'pet', 0, 1, 'Explique o bug para ele.'),
  i('pet_cat', 'Gato laranja', 'pet', 300, 4, 'Vai deitar no teclado.'),
  i('pet_drone', 'Robô flutuante', 'pet', 560, 7, 'Faz code review com o olhar.'),
  i('outfit_tshirt', 'Camiseta', 'outfit', 0, 1, 'De algum evento de tech.'), i('outfit_hoodie', 'Moletom', 'outfit', 80, 1, 'O uniforme oficial.'),
  i('outfit_flannel', 'Camisa xadrez', 'outfit', 190, 3, 'Clássico do backend.'), i('outfit_hoodie_python', 'Moletom Python', 'outfit', 320, 5, 'import conforto'),
  i('outfit_pajama', 'Pijama de xadrez', 'outfit', 150, 2, 'Home office levado a sério.'), i('outfit_suit', 'Terno da demo', 'outfit', 450, 6, 'O cliente está na call.'),
  i('outfit_cape', 'Traje de deploy', 'outfit', 600, 8, 'Para subir na sexta-feira.'), i('outfit_astro', 'Traje espacial', 'outfit', 980, 10, 'Em órbita desde a última sprint.'),
  i('acc_cap', 'Boné', 'hat', 110, 2, 'Aba reta é opcional.'), i('acc_beanie', 'Gorro de lã', 'hat', 130, 2, 'Veste bem até em 40 graus.'), i('acc_headphones', 'Headset neon', 'hat', 170, 2, 'Não me interrompa.'),
  i('acc_glasses', 'Óculos', 'face', 60, 1, 'Para ver C#.'), i('acc_patch', 'Tapa-olho', 'face', 120, 3, 'Perdeu num conflito de merge.'), i('acc_mask', 'Máscara ninja', 'face', 210, 4, 'Commit sem deixar rastro.'), i('acc_shades', 'Óculos pixelados', 'face', 260, 5, 'Deploy feito. Lide com isso.'), i('acc_vr', 'Visor VR', 'face', 540, 8, 'A daily agora é imersiva.'),
  i('back_pack', 'Mochila', 'back', 140, 2, 'Carregador, cabo, outro cabo.'), i('back_cape', 'Capa vermelha', 'back', 380, 5, 'Balança sozinha. É de propósito.'), i('back_jet', 'Mochila a jato', 'back', 820, 9, 'Sai da reunião voando.'), i('back_wings', 'Asas', 'back', 1300, 11, 'Trinta dias sem quebrar a produção.'),
  // só caem de chefe
  i('pet_bug', 'Bug domesticado', 'pet', 0, 1, 'Agora é uma feature.', 'bug'),
  i('wall_clock', 'Relógio do Deadline', 'wall', 0, 1, 'Marca a hora de verdade.', 'deadline'),
  i('wall_floppy', 'Disquete de ouro', 'wall', 0, 1, 'O último backup que funcionou.', 'legacy'),
  i('window_neon', 'Portal neon', 'window', 0, 1, 'As duas branches, enfim em paz.', 'merge'),
  i('acc_crown', 'Coroa do Foco', 'hat', 0, 1, 'Isso podia ser um e-mail.', 'meeting'),
  i('pc_reactor', 'Núcleo do Kernel', 'pc', 0, 1, 'Roda qualquer coisa. Até Java.', 'panic'),
  i('chair_throne', 'Trono dourado', 'chair', 1500, 12, 'Para quem não falha.'),
  // cada classe chega vestida: de graça ao escolher a classe
  ...CLASS_KEYS.flatMap((c): Item[] => [{ ...i(outfitOf(c), `Traje de ${CLASSES[c].short}`, 'outfit', 0, 1, `Muda no nível 5 e no 12, com a sua classe.`), cls: c }, { ...i(hatOf(c), HAT[c], 'hat', 0, 1, `Parte do traje de ${CLASSES[c].short}.`), cls: c }]),
];
export const itemOf = (key: string) => ITEMS.find(x => x.key === key);
export const STARTER: Partial<Record<Slot, string>> = {
  desk: 'desk_basic', chair: 'chair_simple', monitor: 'monitor_crt', keyboard: 'keyboard_membrane', peripherals: 'periph_simple_mouse', pc: 'pc_beige', window: 'window_round', wall: 'wall_poster', environment: 'env_messy', pet: 'pet_duck',
  outfit: 'outfit_tshirt',
};
export const ROOM_SLOTS: Slot[] = ['desk', 'monitor', 'keyboard', 'peripherals', 'pc', 'chair', 'window', 'wall', 'environment', 'pet'];
export const AVATAR_SLOTS: Slot[] = ['outfit', 'hat', 'face', 'back'];
export const SLOT_LABEL: Record<Slot, string> = { desk: 'mesa', chair: 'cadeira', monitor: 'monitor', keyboard: 'teclado', peripherals: 'periféricos', pc: 'gabinete', window: 'janela', wall: 'parede', environment: 'ambiente', pet: 'mascote', outfit: 'roupa', hat: 'cabeça', face: 'rosto', back: 'costas' };

export interface BossDef { kind: BossKind; name: string; title: string; line: string; loot: string; color: string }
export const BOSSES: BossDef[] = [
  { kind: 'bug', name: 'Null, o Bug', title: 'só acontece em produção', line: '"Na sua máquina eu não existo."', loot: 'pet_bug', color: '#ff4fd8' },
  { kind: 'deadline', name: 'Deadline', title: 'era para ontem', line: '"Tique. Taque. Cadê a entrega?"', loot: 'wall_clock', color: '#ff5470' },
  { kind: 'legacy', name: 'Golem Legado', title: 'ninguém sabe quem escreveu', line: '"Se funciona, não encoste."', loot: 'wall_floppy', color: '#9dff57' },
  { kind: 'merge', name: 'Conflito de Merge', title: 'duas cabeças, nenhuma razão', line: '"Aceite a minha!" "Não, a minha!"', loot: 'window_neon', color: '#00ff88' },
  { kind: 'meeting', name: 'Reunião Infinita', title: 'só cinco minutinhos', line: '"Alguém está com o microfone aberto."', loot: 'acc_crown', color: '#6f9dff' },
  { kind: 'panic', name: 'Kernel Panic', title: 'a tela azul do fim', line: '"Você salvou antes, né?"', loot: 'pc_reactor', color: '#4d9dff' },
];
export const bossOf = (k: BossKind) => BOSSES.find(b => b.kind === k)!;

export const ACHIEVEMENTS: { key: string; name: string; how: string }[] = [
  { key: 'first_commit', name: 'Primeiro Commit', how: 'Conclua seu primeiro hábito' },
  { key: 'code_streak', name: 'Code Streak', how: 'Sete dias seguidos' },
  { key: 'no_days_off', name: 'No Days Off', how: 'Trinta dias seguidos' },
  { key: 'senior_dev', name: 'Senior Dev', how: 'Chegue ao nível 10' },
  { key: 'big_brain', name: 'Big Brain', how: 'Conclua 100 tarefas' },
  { key: 'hotfix', name: 'Hotfix', how: 'Derrote seu primeiro chefe' },
  { key: 'exterminador', name: 'Rollback Total', how: 'Derrote os seis chefes' },
  { key: 'setup_master', name: 'Setup Master', how: 'Compre algo para cada canto do quarto' },
  { key: 'perfect_day', name: 'Build Verde', how: 'Feche um dia com três ou mais hábitos, todos feitos' },
  { key: 'poliglota', name: 'Poliglota', how: 'Jogue com quatro classes diferentes' },
  { key: 'promovido', name: 'Promovido', how: 'Evolua sua classe até a forma final, no nível 12' },
  { key: 'full_stack', name: 'Full Stack', how: 'Tenha hábitos fáceis, médios e difíceis' },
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
