// Ponte entre as telas e o quarto 3D, que é um só e nunca desmonta.
import { useEffect, useSyncExternalStore } from 'react';
import type { ViewName, Loadout } from '@/lib/room/engine';
import type { RoomKey, Slot } from '@/lib/core/types';
interface StageState { view: ViewName; preview: Loadout | null; look: Loadout | null; /** cômodo aberto na tela inicial */ room: RoomKey; /** canto que a pessoa acabou de tocar */ picked: Slot | null }
let state: StageState = { view: 'room', preview: null, look: null, room: 'quarto', picked: null }; const subs = new Set<() => void>();
export const getStage = () => state;
export function setStage(p: Partial<StageState>) { state = { ...state, ...p }; subs.forEach(f => f()); }
export const useStageState = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f); }; }, getStage, getStage);
/** A tela pede um enquadramento enquanto estiver montada. */
export function useStage(view: ViewName, preview: Loadout | null = null) { const key = JSON.stringify(preview); useEffect(() => { setStage({ view, preview: key === 'null' ? null : JSON.parse(key) }); }, [view, key]); }
