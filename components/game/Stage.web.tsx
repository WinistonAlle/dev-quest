import { useEffect, useRef, useState } from 'react';
import { router, usePathname } from 'expo-router';
import type { Room, ViewName } from '@/lib/room/engine';
import { bossOf, itemOf, STARTER } from '@/lib/core/catalog';
import { rankOf } from '@/lib/core/hero';
import { levelInfo } from '@/lib/core/game';
import { getSave, onEvents, useSave } from '@/lib/core/store';
import { getStage, setStage, useStageState } from '@/lib/ui/stage';
import { useLayout } from '@/lib/ui/layout';
import { useSky } from '@/lib/weather';
import { theme } from '@/lib/ui/theme';
import { play } from '@/lib/ui/sound';
import type { Slot } from '@/lib/core/types';

export function Stage() {
  const ref = useRef<HTMLCanvasElement>(null), room = useRef<Room | null>(null); const [ready, setReady] = useState(false), [broken, setBroken] = useState(false);
  const save = useSave(), stage = useStageState(), sky = useSky(), path = usePathname(); const { width, wide, panel, stageH } = useLayout();
  const inGame = !!save && !['/start', '/login', '/'].includes(path); const load = { ...(save?.equipped ?? STARTER), ...(save ? { body: JSON.stringify(save.body), cls: save.cls, rank: String(rankOf(levelInfo(save.xp).level)) } : {}), ...stage.look, ...stage.preview }; const loadKey = JSON.stringify(load);

  const home = path === '/home', insets = wide ? { left: 24, right: panel + 40, top: inGame ? 96 : 30, bottom: home ? 78 : 30 } : { left: 0, right: 0, top: inGame ? 76 : 16, bottom: home ? 50 : 14 };

  useEffect(() => {
    let dead = false; const el = ref.current!;
    import('@/lib/room/engine').then(({ createRoom }) => {
      if (dead) return; const r = createRoom(el, { loadout: JSON.parse(loadKey), ...sky, room: getStage().room, quality: matchMedia('(pointer: fine)').matches ? 'high' : 'normal', reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches, onReady: () => setReady(true), onPick: s => {
        const now = getSave(); if (!now || ['/start', '/login'].includes(location.pathname)) return; if (s === 'boss') return router.navigate('/boss'); if (s === 'avatar') return router.navigate('/hero');
        // o item reage no lugar; trocar é decisão de quem tocou
        const slot = s as Slot; room.current?.poke(slot, itemOf(now.equipped[slot] ?? '')?.say); play('poke', now.sound); if (location.pathname === '/shop') router.setParams({ slot }); else if (location.pathname === '/home') setStage({ picked: slot }); } });
      room.current = r; if (process.env.NODE_ENV !== 'production') (window as unknown as { __room: Room }).__room = r; setReady(x => x || false); sync.current?.();
    }).catch(() => setBroken(true));
    return () => { dead = true; room.current?.dispose(); room.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const bossKind = inGame && save.boss && !save.boss.beaten ? save.boss.kind : null; const sync = useRef<() => void>(undefined);
  sync.current = () => { const r = room.current; if (!r) return; r.resize(width, stageH); r.setInsets(insets); r.setView(stage.view as ViewName); r.setSky(sky.hour, sky.weather, sky.rise, sky.set); r.setRoom(stage.room); r.setLoadout(load); r.setTrophies(save?.trophies ?? []); if (bossKind) r.setBoss(bossKind); else if (!inGame) r.setBoss(null); r.showBoss(!['avatar', 'face', 'back', 'window', 'chair', 'keyboard', 'monitor'].includes(stage.view)); };
  useEffect(() => { room.current?.resize(width, stageH); room.current?.setInsets(insets); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [width, stageH, wide, panel, inGame, home]);
  useEffect(() => { room.current?.setView(stage.view); room.current?.showBoss(!['avatar', 'face', 'back', 'window', 'chair', 'keyboard', 'monitor'].includes(stage.view)); }, [stage.view]);
  const cls = useRef(load.cls); useEffect(() => { room.current?.setLoadout(JSON.parse(loadKey)); if (cls.current !== load.cls) { cls.current = load.cls; const t = setTimeout(() => room.current?.emote(), 260); return () => clearTimeout(t); } /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [loadKey]);
  useEffect(() => { room.current?.setSky(sky.hour, sky.weather, sky.rise, sky.set); }, [sky.hour, sky.weather, sky.rise, sky.set]);
  useEffect(() => { room.current?.setRoom(stage.room); }, [stage.room]);
  const trophies = (save?.trophies ?? []).join(); useEffect(() => { room.current?.setTrophies(getSave()?.trophies ?? []); }, [trophies]);
  // ao vencer, quem tira o chefe de cena é a própria animação de derrota
  useEffect(() => { if (bossKind) room.current?.setBoss(bossKind); else if (!inGame) room.current?.setBoss(null); }, [bossKind, inGame]);
  useEffect(() => onEvents(ev => { const r = room.current; if (!r) return; const hit = ev.find(e => e.type === 'hit'), rew = ev.find(e => e.type === 'reward'); if (hit?.type === 'hit') r.attack(hit.dmg, hit.crit, hit.kill); else if (rew) r.cheer(); if (rew?.type === 'reward') r.reward(`+${rew.xp}xp`); if (ev.some(e => e.type === 'level')) setTimeout(() => room.current?.cheer(), hit ? 900 : 0); }), []);

  return <div role="region" aria-label="Sua casa em 3D" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: stageH, background: `radial-gradient(circle at ${wide ? '35%' : '50%'} 45%, #1f2442, ${theme.bg} 70%)` }}>
    <canvas ref={ref} aria-label={save?.boss ? `Sua casa em 3D. Chefe da semana: ${bossOf(save.boss.kind).name}` : 'Sua casa em 3D'} role="img" style={{ width: '100%', height: '100%', display: 'block', opacity: ready ? 1 : 0, transition: 'opacity 700ms ease-out', cursor: 'grab' }} />
    {!ready && <div style={{ position: 'absolute', top: '46%', left: wide ? 0 : '50%', width: wide ? `calc(100% - ${panel}px)` : 'auto', transform: wide ? undefined : 'translateX(-50%)', textAlign: 'center', fontFamily: theme.mono, fontSize: 13, color: theme.muted }}>{broken ? 'Seu navegador não abriu o quarto 3D. O resto funciona normalmente.' : 'montando seu quarto…'}</div>}
  </div>;
}
