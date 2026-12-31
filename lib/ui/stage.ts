// Ponte entre as telas e o quarto 3D, que é um só e nunca desmonta.
import { useEffect, useSyncExternalStore } from 'react';
import type { ViewName, Loadout } from '@/lib/room/engine';
interface StageState { view: ViewName; preview: Loadout | null; look: Loadout | null }
let state: StageState = { view: 'room', preview: null, look: null }; const subs = new Set<() => void>();
export const getStage = () => state;
export function setStage(p: Partial<StageState>) { state = { ...state, ...p }; subs.forEach(f => f()); }
export const useStageState = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f); }; }, getStage, getStage);
/** A tela pede um enquadramento enquanto estiver montada. */
export function useStage(view: ViewName, preview: Loadout | null = null) { const key = JSON.stringify(preview); useEffect(() => { setStage({ view, preview: key === 'null' ? null : JSON.parse(key) }); }, [view, key]); }
