// Save na nuvem: uma linha por pessoa com o save inteiro. O aparelho manda; a
// nuvem é cópia e ponte entre dispositivos.
import type { SupabaseClient } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import { commit, getSave, onWrite } from './core/store';
import { reviveSave } from './core/game';
import type { Save } from './core/types';
/** XP só cresce, então mede progresso: um save recém-criado nunca apaga um antigo mais avançado. */
export function newest(local: Save | null, remote: Save | null): Save | null { if (!local) return remote; if (!remote) return local; if (remote.xp !== local.xp) return remote.xp > local.xp ? remote : local; return remote.updatedAt > local.updatedAt ? remote : local; }
export async function pull(db: SupabaseClient, uid: string): Promise<Save | null> { const { data, error } = await db.from('saves').select('data').eq('user_id', uid).maybeSingle(); if (error) throw new Error(error.message); return data ? reviveSave(data.data, new Date()) : null; }
export async function push(db: SupabaseClient, uid: string, s: Save) { const { error } = await db.from('saves').upsert({ user_id: uid, data: s, updated_at: new Date(s.updatedAt).toISOString() }); if (error) throw new Error(error.message); }
export type CloudState = { email: string | null; status: 'off' | 'out' | 'syncing' | 'ok' | 'error' };
let state: CloudState = { email: null, status: supabase ? 'out' : 'off' }; const subs = new Set<(s: CloudState) => void>(); const set = (s: CloudState) => { state = s; subs.forEach(f => f(s)); };
export const useCloud = () => { const [s, f] = useState(state); useEffect(() => { subs.add(f); f(state); return () => { subs.delete(f); }; }, []); return s; };
let uid: string | null = null, timer: ReturnType<typeof setTimeout> | undefined, started = false;
async function sync(email: string) { if (!supabase || !uid) return; set({ email, status: 'syncing' }); try { const local = getSave(), best = newest(local, await pull(supabase, uid)); if (best && best !== local) commit(best, true); if (best && best === local) await push(supabase, uid, best); set({ email, status: 'ok' }); } catch { set({ email, status: 'error' }); } }
export function startCloud() {
  if (!supabase || started) return; started = true; const db = supabase;
  db.auth.onAuthStateChange((_e, session) => { const u = session?.user ?? null; if (!u) { uid = null; set({ email: null, status: 'out' }); return; } if (uid === u.id) return; uid = u.id; setTimeout(() => void sync(u.email ?? 'conta'), 0); });
  onWrite(() => { if (!uid) return; clearTimeout(timer); timer = setTimeout(async () => { const s = getSave(); if (!uid || !s) return; try { await push(db, uid, s); set({ ...state, status: 'ok' }); } catch { set({ ...state, status: 'error' }); } }, 1500); });
}
