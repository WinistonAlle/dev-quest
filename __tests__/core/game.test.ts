import { addHabit, bossHp, buy, buyBlock, completeHabit, completeTodo, addTodo, damage, editHabit, equip, globalStreak, isDone, levelInfo, liveStreak, newSave, refresh, removeHabit, reviveSave, setClass } from '@/lib/core/game';
import { addDays, dayKey, daysLeft, weekKey } from '@/lib/core/dates';
import { BOSSES, ITEMS, ROOMS, STARTER, SLOT_LABEL, dealsOf, itemOf, priceOf, rarityOf, roomOf } from '@/lib/core/catalog';
import { BODY, BODY_OPTIONS, CLASS_KEYS, SKINS, randomBody, reviveBody } from '@/lib/core/hero';
import type { Save } from '@/lib/core/types';

const at = (day: string, h = 10) => { const [y, m, d] = day.split('-').map(Number); return new Date(y, m - 1, d, h, 30); };
const MON = '2026-12-28';
const start = (over: Partial<Save> = {}): Save => ({ ...newSave('win', 'backend', [], [{ name: 'codar', diff: 'medium', freq: 'daily' }, { name: 'treinar', diff: 'hard', freq: 'daily' }, { name: 'revisar', diff: 'easy', freq: 'weekly' }], at(MON)), ...over });
const hp = (s: Save, n: number): Save => ({ ...s, boss: { ...s.boss!, hp: n, max: Math.max(n, s.boss!.max) } });

describe('datas no fuso do aparelho', () => {
  it('23h ainda é hoje', () => { expect(dayKey(at(MON, 23))).toBe(MON); });
  it('semana vai de segunda a domingo e atravessa o ano', () => { expect(weekKey('2027-01-03')).toBe(MON); expect(weekKey('2027-01-04')).toBe('2027-01-04'); expect(daysLeft(MON)).toBe(7); expect(daysLeft('2027-01-03')).toBe(1); expect(addDays('2026-12-31', 1)).toBe('2027-01-01'); });
});

describe('hábitos', () => {
  it('paga, soma XP e não paga duas vezes no mesmo dia', () => {
    const s = start(), a = completeHabit(s, s.habits[0].id, at(MON)); expect(a.save.xp).toBe(30); expect(a.save.coins).toBe(80);
    const b = completeHabit(a.save, s.habits[0].id, at(MON, 23)); expect(b.events).toEqual([]); expect(b.save.xp).toBe(30);
  });
  it('semanal só conta uma vez por semana e continua na seguinte', () => {
    const s = start(), id = s.habits[2].id; const a = completeHabit(s, id, at(MON)).save; expect(completeHabit(a, id, at('2027-01-02')).events).toEqual([]);
    const b = completeHabit(a, id, at('2027-01-05')).save; expect(b.habits[2].streak).toBe(2); expect(isDone(b.habits[2], '2027-01-10')).toBe(true);
  });
  it('sete dias seguidos dão bônus de 50% e golpe crítico', () => {
    let s = start(); const id = s.habits[0].id; let last; for (let i = 0; i < 7; i++) { last = completeHabit(hp(refresh(s, at(addDays(MON, i))), 9999), id, at(addDays(MON, i))); s = last.save; }
    expect(last!.events[0]).toEqual({ type: 'reward', coins: 30, xp: 30, bonus: true }); expect(last!.events[1]).toMatchObject({ type: 'hit', dmg: 40, crit: true }); expect(s.achievements.code_streak).toBeDefined();
  });
  it('pular um dia zera o que é mostrado e recomeça do 1, sem tirar moedas', () => {
    const s = start(), id = s.habits[0].id; const a = completeHabit(s, id, at(MON)).save; expect(liveStreak(a.habits[0], '2026-12-30')).toBe(0); expect(globalStreak(a, '2026-12-30')).toBe(0);
    const b = completeHabit(a, id, at('2026-12-30')).save; expect(b.habits[0].streak).toBe(1); expect(b.coins).toBeGreaterThan(a.coins);
  });
});

describe('chefes', () => {
  it('a vida acompanha a lista até o primeiro golpe e depois trava', () => {
    let s = start(); expect(s.boss!.max).toBe(bossHp(s, MON)); const antes = s.boss!.max; s = addHabit(s, 'ler', 'daily', 'hard', at(MON)).save; expect(s.boss!.max).toBeGreaterThan(antes);
    s = completeHabit(s, s.habits[0].id, at(MON)).save; const travada = s.boss!.max; s = addHabit(s, 'x', 'daily', 'hard', at(MON)).save; expect(s.boss!.max).toBe(travada); expect(removeHabit(s, s.habits[1].id, at(MON)).boss!.max).toBe(travada);
  });
  it('é vencível sem perfeição: 5 de 7 dias bastam', () => {
    let s = start(); for (const i of [0, 1, 3, 4, 6]) for (const h of s.habits) s = completeHabit(s, h.id, at(addDays(MON, i))).save; expect(s.boss!.beaten).toBe(true);
  });
  it('vencer dá o item raro uma vez só; na segunda, mais moedas', () => {
    const s = hp(start(), 1), a = completeHabit(s, s.habits[0].id, at(MON)); expect(a.events).toContainEqual({ type: 'loot', boss: 'bug', item: 'pet_bug', coins: 100 }); expect(a.save.owned).toContain('pet_bug'); expect(a.save.trophies).toEqual(['bug']);
    const de = completeHabit(a.save, s.habits[1].id, at(MON)); expect(de.events.some(e => e.type === 'hit')).toBe(false);
    const again: Save = { ...a.save, boss: { ...s.boss!, hp: 1, beaten: false } }; expect(completeHabit(again, s.habits[1].id, at(MON)).events).toContainEqual({ type: 'loot', boss: 'bug', item: null, coins: 180 });
  });
  it('troca toda segunda e fugir não custa nada', () => { const s = start(), n = refresh(s, at('2027-01-04')); expect(n.boss!.kind).toBe('deadline'); expect(n.coins).toBe(s.coins); expect(refresh(n, at('2027-01-04'))).toBe(n); });
  it('cada classe bate do seu jeito', () => {
    const s = start(); expect(damage(s, 'hard', 'habit', false, MON).dmg).toBe(44); const f: Save = { ...s, cls: 'frontend', boss: { ...s.boss!, hits: 3 } }; expect(damage(f, 'easy', 'habit', false, MON)).toEqual({ dmg: 24, crit: true });
    expect(damage({ ...s, cls: 'devops', streak: { n: 40, best: 40, last: MON } }, 'medium', 'habit', false, MON).dmg).toBe(26);
  });
});

describe('missões, tarefas e nível', () => {
  it('missão paga uma vez por dia', () => { let s = addTodo(start(), 'pr', 'easy', at(MON)); const a = completeTodo(s, s.todos[0].id, at(MON)); expect(a.events).toContainEqual({ type: 'quest', key: 'todo', coins: 15 }); s = addTodo(a.save, 'pr2', 'easy', at(MON)); expect(completeTodo(s, s.todos[0].id, at(MON)).events.some(e => e.type === 'quest')).toBe(false); });
  it('curva de nível', () => { expect(levelInfo(0)).toEqual({ level: 1, current: 0, required: 100 }); expect(levelInfo(100).level).toBe(2); expect(levelInfo(300)).toEqual({ level: 3, current: 0, required: 300 }); });
  it('editar o nome para vazio mantém o antigo', () => { const s = start(); expect(editHabit(s, s.habits[0].id, { name: '  ' }, at(MON)).save.habits[0].name).toBe('codar'); });
});

describe('loja', () => {
  it('bloqueia por nível, saldo e item de chefe', () => { const s = start(); expect(buyBlock(s, 'monitor_triple')).toBe('level'); expect(buyBlock(s, 'pet_bug')).toBe('loot'); expect(buyBlock(s, 'outfit_hoodie')).toBe('coins'); expect(buyBlock(s, 'desk_basic')).toBe('owned'); expect(buy(s, 'pet_bug', at(MON)).save).toBe(s); });
  it('compra debita e já equipa; acessório sai com segundo toque', () => { const a = buy(start({ coins: 60 }), 'acc_glasses', at(MON)).save; expect(a.coins).toBe(0); expect(a.equipped.face).toBe('acc_glasses'); expect(equip(a, 'acc_glasses').equipped.face).toBeUndefined(); });
  it('catálogo coerente: chaves únicas, kit inicial grátis, todo chefe tem prêmio', () => { expect(new Set(ITEMS.map(i => i.key)).size).toBe(ITEMS.length); for (const k of Object.values(STARTER)) expect(start().owned).toContain(k); for (const b of BOSSES) expect(ITEMS.find(i => i.key === b.loot)?.loot).toBe(b.kind); });
});

describe('save de fora', () => {
  it('ida e volta preserva', () => { const s = completeHabit(start(), start().habits[0].id, at(MON)).save; expect(reviveSave(JSON.parse(JSON.stringify(s)), at(MON))).toEqual(s); });
  it('recusa lixo e limpa valores impossíveis', () => { expect(reviveSave({ oi: 1 }, at(MON))).toBeNull(); expect(reviveSave(null, at(MON))).toBeNull(); const r = reviveSave({ ...start(), coins: -5, owned: ['nada'], equipped: { desk: 'desk_standing' } }, at(MON))!; expect(r.coins).toBe(0); expect(r.owned).not.toContain('nada'); expect(r.equipped.desk).toBe('desk_basic'); });
});

describe('classes', () => {
  const c = (cls: Save['cls'], over: Partial<Save> = {}): Save => ({ ...start(), cls, ...over }); const log = (habits: number, todos = 0) => ({ [MON]: { habits, todos, xp: 0 } });
  it('ladino abre o dia com crítico, e só abre', () => { const s = { ...start(), cls: 'security' as const, boss: { ...start().boss!, hp: 9999, max: 9999 } }; const a = completeHabit(s, s.habits[0].id, at(MON)); expect(a.events).toContainEqual({ type: 'hit', dmg: 40, crit: true, kill: false }); expect(completeHabit(a.save, s.habits[1].id, at(MON)).events).toContainEqual({ type: 'hit', dmg: 34, crit: false, kill: false }); });
  it('vidente cresce com os hábitos já feitos, até 50%', () => { expect(damage(c('data', { log: log(1) }), 'medium', 'habit', false, MON).dmg).toBe(20); expect(damage(c('data', { log: log(3) }), 'medium', 'habit', false, MON).dmg).toBe(24); expect(damage(c('data', { log: log(30) }), 'medium', 'habit', false, MON).dmg).toBe(30); });
  it('arqueiro, bardo e caçador', () => { expect(damage(c('mobile'), 'easy', 'habit', false, MON).dmg).toBe(19); expect(damage(c('indie'), 'hard', 'todo', false, MON).dmg).toBe(48); const s = c('qa'); expect(damage(s, 'medium', 'habit', false, MON).dmg).toBe(20); expect(damage({ ...s, boss: { ...s.boss!, hp: 1 } }, 'medium', 'habit', false, MON).dmg).toBe(30); });
  it('trocar entrega o traje, veste se usava o antigo e respeita roupa própria', () => { const a = setClass(start(), 'indie', at(MON)).save; expect(a.equipped).toMatchObject({ outfit: 'set_indie', hat: 'hat_indie' }); expect(a.owned).toEqual(expect.arrayContaining(['set_backend', 'set_indie'])); const own = setClass(equip(start(), 'outfit_tshirt'), 'data', at(MON)).save; expect(own.equipped.outfit).toBe('outfit_tshirt'); expect(buyBlock(own, 'set_qa')).toBe('class'); });
  it('promove no nível 5 e no 12', () => { const s = start({ xp: 995 }); expect(completeHabit(s, s.habits[1].id, at(MON)).events).toContainEqual({ type: 'rank', rank: 1 }); });
});

describe('aparência', () => {
  it('corpo inválido vira corpo válido', () => { expect(reviveBody(null)).toEqual(BODY); expect(reviveBody({ height: 9, skin: 'xx', hair: 'afro' })).toEqual({ ...BODY, height: 1, hair: 'afro' }); });
  it('todo sorteio é um herói que o save aceita', () => { for (let i = 0; i < 300; i++) { const b = randomBody(); expect(reviveBody(b)).toEqual(b); } });
  it('opções sem chave repetida e classes com item próprio', () => { for (const l of Object.values(BODY_OPTIONS)) expect(new Set(l.map(o => o.key)).size).toBe(l.length); for (const k of CLASS_KEYS) for (const p of ['set_', 'hat_']) expect(ITEMS.some(i => i.key === p + k)).toBe(true); expect(SKINS.length).toBeGreaterThan(12); });
  it('save antigo: pele e cabelo viram corpo, compra volta em moedas, capa e acessório continuam', () => {
    const { body: _b, ...old } = start({ coins: 10 }); const r = reviveSave({ ...old, owned: ['tone_5', 'hair_mohawk', 'outfit_cape', 'acc_glasses'], equipped: { ...STARTER, skin_tone: 'tone_4', hair: 'hair_mohawk', outfit: 'outfit_cape', accessory: 'acc_glasses' } }, at(MON))!;
    expect(r.coins).toBe(540); expect(r.body).toMatchObject({ skin: 's9', hair: 'mohawk' }); expect(r.equipped).toMatchObject({ outfit: 'outfit_cape', back: 'back_cape', face: 'acc_glasses' }); expect(r.equipped.hat).toBeUndefined(); expect(reviveSave(r, at(MON))!.coins).toBe(540);
  });
});

describe('casa, raridade e ofertas', () => {
  it('chaves únicas, e todo canto tem peça inicial grátis e um cômodo', () => {
    expect(new Set(ITEMS.map(i => i.key)).size).toBe(ITEMS.length);
    for (const r of ROOMS) for (const sl of r.slots) { expect(roomOf(sl)).toBe(r.key); expect(SLOT_LABEL[sl]).toBeTruthy(); expect(itemOf(STARTER[sl]!)?.price).toBe(0); }
  });
  it('nada à venda num cômodo antes de ele abrir', () => { for (const i of ITEMS) { const r = ROOMS.find(x => x.slots.includes(i.slot)); if (r && !i.loot) expect(i.level).toBeGreaterThanOrEqual(r.level); } });
  it('tudo na casa responde ao toque', () => { expect(ITEMS.filter(i => ROOMS.some(r => r.slots.includes(i.slot)) && !i.say).map(i => i.key)).toEqual([]); });
  it('raridade acompanha o preço', () => { expect(rarityOf(itemOf('sofa_old')!)).toBe('comum'); expect(rarityOf(itemOf('pet_bug')!)).toBe('lendario'); });
  it('três ofertas por dia, iguais o dia todo e trocadas no seguinte', () => { const a = dealsOf(MON); expect(Object.keys(a)).toHaveLength(3); expect(dealsOf(MON)).toEqual(a); expect(dealsOf('2026-12-29')).not.toEqual(a); for (const [k, v] of Object.entries(a)) { expect(v).toBeLessThan(itemOf(k)!.price); expect(priceOf(k, MON)).toBe(v); } });
  it('comprar na oferta cobra o preço da oferta', () => { const [k, v] = Object.entries(dealsOf(MON))[0]; const r = buy(start({ coins: v, xp: 99999 }), k, at(MON)); expect(r.save.coins).toBe(0); expect(r.save.owned).toContain(k); });
  it('save antigo ganha as peças iniciais dos cômodos novos sem perder nada', () => {
    const s = start({ coins: 777 }); const old = { ...s, owned: s.owned.filter(k => !k.startsWith('sofa')), equipped: { ...s.equipped, desk: 'desk_basic' } } as Save; delete old.equipped.sofa; const r = reviveSave(old, at(MON))!; expect(r.coins).toBe(777); expect(r.equipped.sofa).toBe('sofa_old'); expect(r.owned).toContain('sofa_old');
  });
});
