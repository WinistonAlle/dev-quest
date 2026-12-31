// As regras do jogo. Tudo puro: recebe o save e a hora, devolve outro save e a
// lista do que aconteceu. Quem encena (3D, som, avisos) só lê os eventos.
import { ACHIEVEMENTS, BOSSES, DIFF, ITEMS, QUESTS, CORE_SLOTS, STARTER, bossOf, itemOf, priceOf, rarityOf } from './catalog';
import { BODY, CLASS_KEYS, hatOf, outfitOf, rankOf, reviveBody, type Body } from './hero';
import { addDays, dayKey, daysLeft, weekKey } from './dates';
import type { DevClass, Difficulty, Frequency, GameEvent, Habit, Outcome, Save, Slot } from './types';

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

export function levelInfo(xp: number) { let level = 1, rest = Math.max(0, xp); while (rest >= level * 100) { rest -= level * 100; level++; } return { level, current: rest, required: level * 100 }; }

export function newSave(name: string, cls: DevClass, goals: string[], habits: { name: string; diff: Difficulty; freq: Frequency }[], now: Date, body: Body = BODY): Save {
  const s: Save = {
    v: 1, createdAt: dayKey(now), updatedAt: now.getTime(), name: name.trim() || 'você', cls, body, goals, xp: 0, coins: 60, streak: { n: 0, best: 0, last: null },
    habits: habits.map(h => makeHabit(h.name, h.freq, h.diff, now)), todos: [], log: {}, owned: [...ITEMS.filter(i => i.price === 0 && !i.loot && !i.cls).map(i => i.key), outfitOf(cls), hatOf(cls)], equipped: { ...STARTER, outfit: outfitOf(cls), hat: hatOf(cls) },
    achievements: {}, boss: null, trophies: [], bossesSeen: 0, quests: { day: dayKey(now), claimed: [], hard: 0 }, stats: { habits: 0, todos: 0, damage: 0, crits: 0 }, tour: false, sound: true,
  };
  return refresh(s, now);
}
const makeHabit = (name: string, freq: Frequency, diff: Difficulty, now: Date): Habit => ({ id: uid(), name: name.trim().slice(0, 60), freq, diff, streak: 0, best: 0, last: null, created: dayKey(now) });

export const isDone = (h: Habit, today: string) => h.last !== null && (h.freq === 'daily' ? h.last === today : weekKey(h.last) === weekKey(today));
/** Streak que vale mostrar: se a corrente já quebrou, é zero, mesmo sem ter gravado nada. */
export const liveStreak = (h: Habit, today: string) => { if (!h.last) return 0; const ok = h.freq === 'daily' ? h.last >= addDays(today, -1) : weekKey(h.last) >= addDays(weekKey(today), -7); return ok ? h.streak : 0; };
export const globalStreak = (s: Save, today: string) => (s.streak.last && s.streak.last >= addDays(today, -1) ? s.streak.n : 0);

/** Vida do chefe: 60% do dano que os hábitos atuais conseguem dar até domingo. Vencível sem perfeição. */
export function bossHp(s: Pick<Save, 'habits'>, today: string) { const left = daysLeft(today); const pot = s.habits.reduce((a, h) => a + DIFF[h.diff].dmg * (h.freq === 'daily' ? left : 1), 0); return Math.max(60, Math.round(pot * 0.6 / 10) * 10); }

/** Vira o dia e a semana: chefe novo toda segunda, missões novas todo dia. Idempotente. */
export function refresh(s: Save, now: Date): Save {
  const today = dayKey(now), week = weekKey(today); let n = s;
  if (n.quests.day !== today) n = { ...n, quests: { day: today, claimed: [], hard: 0 } };
  if (!n.boss || n.boss.week !== week) { const hp = bossHp(n, today); n = { ...n, boss: { week, kind: BOSSES[n.bossesSeen % BOSSES.length].kind, hp, max: hp, hits: 0, beaten: false }, bossesSeen: n.bossesSeen + 1 }; }
  return n;
}
/** Enquanto ninguém bateu, a vida acompanha a lista de hábitos. */
const rescale = (s: Save, today: string): Save => { if (!s.boss || s.boss.hits || s.boss.beaten) return s; const hp = bossHp(s, today); return { ...s, boss: { ...s.boss, hp, max: hp } }; };

export function damage(s: Save, diff: Difficulty, kind: 'habit' | 'todo', streakHit: boolean, today: string) {
  let d = kind === 'habit' ? DIFF[diff].dmg : DIFF[diff].todoDmg;
  if (s.cls === 'backend' && diff === 'hard') d *= 1.3; if (s.cls === 'devops') d *= 1 + Math.min(0.3, globalStreak(s, today) * 0.02);
  // o registro do dia já conta o golpe atual quando isto roda dentro de uma jogada
  const l = s.log[today], done = (l?.habits ?? 0) + (l?.todos ?? 0); if (s.cls === 'data') d *= 1 + Math.min(0.5, Math.max(0, (l?.habits ?? 0) - (kind === 'habit' ? 1 : 0)) * 0.1); if (s.cls === 'mobile' && diff === 'easy') d *= 1.6; if (s.cls === 'indie' && kind === 'todo') d *= 2; if (s.cls === 'qa' && s.boss && s.boss.hp < s.boss.max * 0.4) d *= 1.5;
  const crit = streakHit || (s.cls === 'security' && done <= 1) || (s.cls === 'frontend' && ((s.boss?.hits ?? 0) + 1) % 4 === 0); return { dmg: Math.round(d * (crit ? 2 : 1)), crit };
}

export function questProgress(s: Save, today: string) { const l = s.log[today]; const v = { two: l?.habits ?? 0, hard: s.quests.day === today ? s.quests.hard : 0, todo: l?.todos ?? 0 }; return QUESTS.map(q => ({ ...q, value: Math.min(q.goal, v[q.key]), done: s.quests.day === today && s.quests.claimed.includes(q.key) })); }

/** Tudo que acontece depois de concluir algo: XP, golpe, missão, chefe, conquista. */
function settle(s: Save, kind: 'habit' | 'todo', diff: Difficulty, bonus: boolean, now: Date): Outcome {
  const today = dayKey(now), ev: GameEvent[] = []; const before = levelInfo(s.xp).level; const [c, xp] = DIFF[diff][kind]; const coins = bonus ? Math.floor(c * 1.5) : c; ev.push({ type: 'reward', coins, xp, bonus });
  const log = s.log[today] ?? { habits: 0, todos: 0, xp: 0 };
  let n: Save = { ...s, xp: s.xp + xp, coins: s.coins + coins, log: { ...s.log, [today]: { habits: log.habits + (kind === 'habit' ? 1 : 0), todos: log.todos + (kind === 'todo' ? 1 : 0), xp: log.xp + xp } }, quests: { ...s.quests, hard: s.quests.hard + (diff === 'hard' ? 1 : 0) }, stats: { ...s.stats, habits: s.stats.habits + (kind === 'habit' ? 1 : 0), todos: s.stats.todos + (kind === 'todo' ? 1 : 0) } };
  if (n.boss && !n.boss.beaten) {
    const { dmg, crit } = damage(n, diff, kind, bonus, today); const hp = Math.max(0, n.boss.hp - dmg), kill = hp === 0; ev.push({ type: 'hit', dmg, crit, kill });
    n = { ...n, boss: { ...n.boss, hp, hits: n.boss.hits + 1, beaten: kill }, stats: { ...n.stats, damage: n.stats.damage + dmg, crits: n.stats.crits + (crit ? 1 : 0) } };
    if (kill) { const def = bossOf(n.boss!.kind); const fresh = !n.owned.includes(def.loot); const prize = fresh ? 100 : 180; ev.push({ type: 'loot', boss: def.kind, item: fresh ? def.loot : null, coins: prize }); n = { ...n, coins: n.coins + prize, xp: n.xp + 100, owned: fresh ? [...n.owned, def.loot] : n.owned, trophies: n.trophies.includes(def.kind) ? n.trophies : [...n.trophies, def.kind] }; }
  }
  for (const q of questProgress(n, today)) if (!q.done && q.value >= q.goal) { n = { ...n, coins: n.coins + q.coins, quests: { ...n.quests, claimed: [...n.quests.claimed, q.key] } }; ev.push({ type: 'quest', key: q.key, coins: q.coins }); }
  const after = levelInfo(n.xp).level; if (after > before) { n = { ...n, coins: n.coins + after * 10 }; ev.push({ type: 'level', level: after }); if (rankOf(after) > rankOf(before)) ev.push({ type: 'rank', rank: rankOf(after) as 1 | 2 }); }
  const a = award(n, today); return { save: a.save, events: [...ev, ...a.events] };
}

function award(s: Save, today: string): Outcome {
  const starter = new Set(Object.values(STARTER)); const daily = s.habits.filter(h => h.freq === 'daily');
  const test: Record<string, boolean> = {
    first_commit: s.stats.habits >= 1, code_streak: s.streak.n >= 7, no_days_off: s.streak.n >= 30, senior_dev: levelInfo(s.xp).level >= 10, big_brain: s.stats.todos >= 100, hotfix: s.trophies.length >= 1, exterminador: s.trophies.length >= BOSSES.length,
    open_house: levelInfo(s.xp).level >= 8, collector: s.owned.filter(k => { const x = itemOf(k); return !!x && !x.cls && (x.price > 0 || !!x.loot); }).length >= 30, legendary: s.owned.some(k => { const x = itemOf(k); return !!x && rarityOf(x) === 'lendario'; }), setup_master: CORE_SLOTS.every(sl => s.owned.some(k => itemOf(k)?.slot === sl && !starter.has(k))), perfect_day: daily.length >= 3 && daily.every(h => isDone(h, today)), poliglota: CLASS_KEYS.filter(c => s.owned.includes(outfitOf(c))).length >= 4, promovido: levelInfo(s.xp).level >= 12, full_stack: (['easy', 'medium', 'hard'] as const).every(d => s.habits.some(h => h.diff === d)),
  };
  const keys = ACHIEVEMENTS.map(a => a.key).filter(k => test[k] && !s.achievements[k]); if (!keys.length) return { save: s, events: [] };
  return { save: { ...s, achievements: { ...s.achievements, ...Object.fromEntries(keys.map(k => [k, today])) } }, events: keys.map(key => ({ type: 'achievement', key })) };
}

export function completeHabit(raw: Save, id: string, now: Date): Outcome {
  const today = dayKey(now), s = refresh(raw, now), h = s.habits.find(x => x.id === id); if (!h || isDone(h, today)) return { save: s, events: [] };
  const streak = liveStreak(h, today) + 1; const g = globalStreak(s, today); const n = s.streak.last === today ? s.streak.n : g + 1;
  const next: Save = { ...s, habits: s.habits.map(x => (x.id === id ? { ...x, streak, best: Math.max(x.best, streak), last: today } : x)), streak: { n, best: Math.max(s.streak.best, n), last: today } };
  return settle(next, 'habit', h.diff, h.freq === 'daily' && streak % 7 === 0, now);
}
export function completeTodo(raw: Save, id: string, now: Date): Outcome { const s = refresh(raw, now), t = s.todos.find(x => x.id === id); if (!t) return { save: s, events: [] }; return settle({ ...s, todos: s.todos.filter(x => x.id !== id) }, 'todo', t.diff, false, now); }

export function addHabit(raw: Save, name: string, freq: Frequency, diff: Difficulty, now: Date): Outcome { const s = refresh(raw, now); if (!name.trim()) return { save: s, events: [] }; const n = rescale({ ...s, habits: [...s.habits, makeHabit(name, freq, diff, now)] }, dayKey(now)); return award(n, dayKey(now)); }
export function editHabit(s: Save, id: string, patch: Partial<Pick<Habit, 'name' | 'diff' | 'freq'>>, now: Date): Outcome { return award(rescale({ ...s, habits: s.habits.map(h => (h.id === id ? { ...h, ...patch, name: (patch.name ?? h.name).trim().slice(0, 60) || h.name } : h)) }, dayKey(now)), dayKey(now)); }
export const removeHabit = (s: Save, id: string, now: Date): Save => rescale({ ...s, habits: s.habits.filter(h => h.id !== id) }, dayKey(now));
export const addTodo = (s: Save, name: string, diff: Difficulty, now: Date): Save => (name.trim() ? { ...s, todos: [{ id: uid(), name: name.trim().slice(0, 80), diff, created: dayKey(now) }, ...s.todos] } : s);
export const removeTodo = (s: Save, id: string): Save => ({ ...s, todos: s.todos.filter(t => t.id !== id) });

/** Trocar de classe é grátis e entrega o traje dela. Quem estava com o traje antigo já troca de roupa. */
export function setClass(s: Save, cls: DevClass, now: Date): Outcome { if (s.cls === cls) return { save: s, events: [] }; const e = { ...s.equipped }; if (e.outfit === outfitOf(s.cls)) e.outfit = outfitOf(cls); if (e.hat === hatOf(s.cls)) e.hat = hatOf(cls); return award({ ...s, cls, equipped: e, owned: [...new Set([...s.owned, outfitOf(cls), hatOf(cls)])] }, dayKey(now)); }

export type BuyBlock = 'owned' | 'loot' | 'class' | 'level' | 'coins' | null;
export function buyBlock(s: Save, key: string, day = dayKey(new Date())): BuyBlock { const it = itemOf(key); if (!it || s.owned.includes(key)) return 'owned'; if (it.loot) return 'loot'; if (it.cls) return 'class'; if (levelInfo(s.xp).level < it.level) return 'level'; return s.coins < priceOf(key, day) ? 'coins' : null; }
export function buy(s: Save, key: string, now: Date): Outcome { const day = dayKey(now); if (buyBlock(s, key, day)) return { save: s, events: [] }; const it = itemOf(key)!; return award({ ...s, coins: s.coins - priceOf(key, day), owned: [...s.owned, key], equipped: { ...s.equipped, [it.slot]: key } }, day); }
export function equip(s: Save, key: string): Save { const it = itemOf(key); if (!it || !s.owned.includes(key)) return s; const off = ['hat', 'face', 'back'].includes(it.slot) && s.equipped[it.slot] === key; return { ...s, equipped: { ...s.equipped, [it.slot]: off ? undefined : key } as Partial<Record<Slot, string>> }; }

const OLD_HAIR: Record<string, Partial<Body>> = { hair_basic: { hair: 'messy' }, hair_long: { hair: 'long' }, hair_spiky: { hair: 'spiky', hairColor: 'h5' }, hair_mohawk: { hair: 'mohawk', hairColor: 'h12' } }, OLD_TONE: Record<string, string> = { tone_1: 's2', tone_2: 's4', tone_3: 's7', tone_4: 's9', tone_5: 'f5' }, REFUND: Record<string, number> = { tone_5: 250, hair_spiky: 90, hair_mohawk: 280 };

/** Valida um save vindo de fora (arquivo ou nuvem): completa o que faltar, recusa o que não é save. */
export function reviveSave(x: unknown, now: Date): Save | null {
  if (!x || typeof x !== 'object') return null; const o = x as Partial<Save>; if (o.v !== 1 || typeof o.name !== 'string' || !Array.isArray(o.habits) || !Array.isArray(o.todos)) return null;
  const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : 0); const base = newSave(o.name, CLASS_KEYS.find(c => c === o.cls) ?? 'frontend', [], [], now);
  const okDiff = (d: unknown): d is Difficulty => d === 'easy' || d === 'medium' || d === 'hard'; const known = (k: unknown): k is string => typeof k === 'string' && !!itemOf(k);
  // saves de antes do criador de herói: pele e cabelo eram itens. Viram corpo, e o que foi comprado volta em moedas
  const raw: unknown[] = Array.isArray(o.owned) ? o.owned : [], prev = (o.equipped ?? {}) as Record<string, string>, legacy = !o.body; const body = legacy ? reviveBody({ ...BODY, ...OLD_HAIR[prev.hair], skin: OLD_TONE[prev.skin_tone] }) : reviveBody(o.body); const back = legacy ? raw.reduce<number>((a, k) => a + (REFUND[k as string] ?? 0), 0) : 0;
  const owned = [...new Set([...base.owned, ...raw.filter(known), ...(legacy && raw.includes('outfit_cape') ? ['back_cape'] : [])])];
  const equipped: Save['equipped'] = { ...base.equipped }; for (const s of ['hat', 'face', 'back'] as const) if (!legacy || prev.outfit !== undefined) delete equipped[s]; if (legacy && prev.accessory && known(prev.accessory) && owned.includes(prev.accessory)) equipped[itemOf(prev.accessory)!.slot] = prev.accessory; if (legacy && prev.outfit === 'outfit_cape') equipped.back = 'back_cape'; for (const [slot, k] of Object.entries(o.equipped ?? {})) if (known(k) && owned.includes(k) && itemOf(k)!.slot === slot) equipped[slot as Slot] = k;
  return refresh({ ...base, ...o, cls: base.cls, body, xp: num(o.xp), coins: num(o.coins) + back, owned, equipped, updatedAt: num(o.updatedAt), habits: o.habits.filter(h => h && typeof h.name === 'string' && okDiff(h.diff)), todos: o.todos.filter(t => t && typeof t.name === 'string' && okDiff(t.diff)), streak: { ...base.streak, ...o.streak }, stats: { ...base.stats, ...o.stats }, quests: { ...base.quests, ...o.quests }, log: o.log ?? {}, achievements: o.achievements ?? {}, trophies: Array.isArray(o.trophies) ? o.trophies.filter(k => BOSSES.some(b => b.kind === k)) : [], boss: o.boss && BOSSES.some(b => b.kind === o.boss!.kind) ? o.boss : null } as Save, now);
}
