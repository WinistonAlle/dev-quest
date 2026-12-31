import { newest, pull, push } from '@/lib/cloud';
import { newSave } from '@/lib/core/game';
const mk = (xp: number, updatedAt: number) => ({ ...newSave('a', 'backend', [], [], new Date()), xp, updatedAt });
describe('save na nuvem', () => {
  it('progresso vence relógio; empate decide pela data', () => { const velho = mk(900, 1), novo = mk(0, 99); expect(newest(novo, velho)).toBe(velho); const a = mk(5, 1), b = mk(5, 2); expect(newest(a, b)).toBe(b); expect(newest(null, a)).toBe(a); expect(newest(a, null)).toBe(a); });
  it('grava e lê a mesma linha; erro do banco sobe', async () => { const rows: Record<string, unknown> = {}; const db = { from: () => ({ upsert: async (r: { user_id: string; data: unknown }) => { rows[r.user_id] = r.data; return { error: null }; }, select: () => ({ eq: (_: string, id: string) => ({ maybeSingle: async () => ({ data: rows[id] ? { data: rows[id] } : null, error: null }) }) }) }) } as never; const s = mk(40, 7); await push(db, 'u', s); expect((await pull(db, 'u'))!.xp).toBe(40); expect(await pull(db, 'x')).toBeNull(); await expect(push({ from: () => ({ upsert: async () => ({ error: { message: 'negado' } }) }) } as never, 'u', s)).rejects.toThrow('negado'); });
});
