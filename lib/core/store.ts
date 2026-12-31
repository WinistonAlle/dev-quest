// O save vivo: guarda no aparelho, avisa as telas e transmite os eventos.
import { useSyncExternalStore } from 'react';
import { reviveSave, refresh } from './game';
import type { GameEvent, Outcome, Save } from './types';
export const SAVE_KEY = 'habitexe.save';
const disk = (): Storage | null => { try { return typeof window !== 'undefined' ? window.localStorage ?? null : null; } catch { return null; } };
function read(): Save | null { try { const t = disk()?.getItem(SAVE_KEY); return t ? reviveSave(JSON.parse(t), new Date()) : null; } catch { return null; } }
let save: Save | null = read(); const subs = new Set<() => void>(), ears = new Set<(e: GameEvent[]) => void>(), writers = new Set<(s: Save) => void>(); let failed = false;
const notify = () => subs.forEach(f => f());
export const getSave = () => save;
export const useSave = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f); }; }, getSave, getSave);
/** false quando o navegador recusou gravar (aba anônima, disco cheio). */
export const diskOk = () => !failed;
export function commit(next: Save, silent = false) { if (next === save) return; save = silent ? next : { ...next, updatedAt: Date.now() }; try { const d = disk(); if (d) d.setItem(SAVE_KEY, JSON.stringify(save)); failed = !d; } catch { failed = true; } notify(); if (!silent) writers.forEach(f => f(save!)); }
/** Aplica uma jogada e transmite o que aconteceu. Devolve o estado anterior, para desfazer. */
export function run(fn: (s: Save, now: Date) => Outcome): Save | null { if (!save) return null; const before = save; const out = fn(save, new Date()); commit(out.save); if (out.events.length) ears.forEach(f => f(out.events)); return before; }
export const patch = (fn: (s: Save, now: Date) => Save) => run((s, now) => ({ save: fn(s, now), events: [] }));
/** Desfazer só vale enquanto nada mais mudou: voltar um save antigo apagaria as jogadas feitas depois. */
export function undoTo(before: Save) { const after = save; return { live: () => save === after, run: () => { if (save !== after) return false; commit(before); return true; } }; }
export const onEvents = (f: (e: GameEvent[]) => void) => { ears.add(f); return () => { ears.delete(f); }; };
export const onWrite = (f: (s: Save) => void) => { writers.add(f); return () => { writers.delete(f); }; };
export function wipe() { save = null; try { disk()?.removeItem(SAVE_KEY); } catch { /* nada */ } notify(); }
export const tick = () => { if (save) { const n = refresh(save, new Date()); if (n !== save) commit(n); } };
// outra aba mexeu: acompanha, em vez de sobrescrever com estado velho
if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('storage', e => { if (e.key === SAVE_KEY || e.key === null) { save = read(); notify(); } });
