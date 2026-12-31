import type { Difficulty, Frequency } from './types';
/** O que a pessoa escreveu na lista da landing, esperando o cadastro. */
export interface Draft { name: string; diff: Difficulty; freq: Frequency | 'once' }
export const DRAFT_KEY = 'habitexe.rascunho';
export function parseDraft(raw: string | null): Draft[] {
  try {
    const x: unknown = JSON.parse(raw ?? '[]'); if (!Array.isArray(x)) return []; const seen = new Set<string>();
    return x.flatMap((d: Partial<Draft> | null) => {
      const name = typeof d?.name === 'string' ? d.name.trim().slice(0, 60) : ''; if (!name || seen.has(name)) return []; seen.add(name);
      return [{ name, diff: d!.diff === 'easy' || d!.diff === 'hard' ? d!.diff : 'medium', freq: d!.freq === 'weekly' || d!.freq === 'once' ? d!.freq : 'daily' } as Draft];
    }).slice(0, 12);
  } catch { return []; }
}
export const readDraft = (): Draft[] => { try { return typeof localStorage !== 'undefined' ? parseDraft(localStorage.getItem(DRAFT_KEY)) : []; } catch { return []; } };
export const clearDraft = () => { try { if (typeof localStorage !== 'undefined') localStorage.removeItem(DRAFT_KEY); } catch { /* sem armazenamento */ } };
