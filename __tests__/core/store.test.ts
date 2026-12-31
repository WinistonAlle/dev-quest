import { completeHabit, newSave } from '@/lib/core/game';
import { commit, getSave, run, undoTo } from '@/lib/core/store';
const now = new Date(2026, 11, 30, 10);
beforeEach(() => commit(newSave('W', 'devops', [], [{ name: 'A', diff: 'easy', freq: 'daily' }, { name: 'B', diff: 'easy', freq: 'daily' }], now)));
const done = (i: number) => undoTo(run(s => completeHabit(s, s.habits[i].id, now))!);
it('desfaz a última jogada', () => { const xp = getSave()!.xp; const u = done(0); expect(getSave()!.xp).toBeGreaterThan(xp); expect(u.run()).toBe(true); expect(getSave()!.xp).toBe(xp); });
it('desfazer antigo não apaga o que veio depois', () => { const a = done(0); done(1); const xp = getSave()!.xp; expect(a.live()).toBe(false); expect(a.run()).toBe(false); expect(getSave()!.xp).toBe(xp); });
