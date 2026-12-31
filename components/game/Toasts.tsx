import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { ACHIEVEMENTS, QUESTS, bossOf, itemOf } from '@/lib/core/catalog';
import { CLASSES } from '@/lib/core/hero';
import { getSave, onEvents, patch, undoTo, useSave } from '@/lib/core/store';
import { equip } from '@/lib/core/game';
import type { BossKind, GameEvent, Save } from '@/lib/core/types';
import { useLayout } from '@/lib/ui/layout';
import { play } from '@/lib/ui/sound';
import { theme } from '@/lib/ui/theme';
import { Box, Btn, Px, Rise, T } from '@/components/ui/kit';

interface Toast { id: number; title: string; body?: string; color: string; undo?: ReturnType<typeof undoTo>; ms: number }
let n = 0; let push: (t: Omit<Toast, 'id'>) => void = () => {};
/** Aviso avulso de qualquer tela. */
export const toast = (title: string, o: Partial<Omit<Toast, 'id' | 'title'>> = {}) => push({ title, color: theme.green, ms: 4200, ...o });
/** Aviso com desfazer: volta o save inteiro para antes da jogada. */
export const undoable = (title: string, before: Save | null, color: string = theme.green) => { if (before) toast(title, { ms: 6000, color, undo: undoTo(before) }); };

export function Toasts() {
  useSave(); // o botão desfazer some assim que outra jogada acontece
  const { wide, panel, height, stageH } = useLayout(); const [list, setList] = useState<Toast[]>([]); const [loot, setLoot] = useState<{ boss: BossKind; item: string | null; coins: number } | null>(null); const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const close = (id: number) => setList(l => l.filter(t => t.id !== id));
  useEffect(() => { push = t => { const id = ++n; setList(l => [...l.slice(-2), { ...t, id }]); timers.current.push(setTimeout(() => close(id), t.ms)); };
    const off = onEvents((ev: GameEvent[]) => { const on = getSave()?.sound ?? true; const later = (f: () => void, ms: number) => timers.current.push(setTimeout(f, ms));
      for (const e of ev) {
        if (e.type === 'reward') { play('coin', on); if (e.bonus) toast('Sete dias seguidos!', { body: '+50% de moedas e golpe crítico', color: theme.gold }); }
        if (e.type === 'hit') play(e.crit ? 'crit' : 'hit', on, 0.75);
        if (e.type === 'quest') later(() => toast('Missão do dia cumprida', { body: `${QUESTS.find(q => q.key === e.key)?.name}: +${e.coins} moedas`, color: theme.cyan }), 900);
        if (e.type === 'level') later(() => { play('level', on); toast(`Nível ${e.level}!`, { body: `+${e.level * 10} moedas e itens novos na loja`, color: theme.gold, ms: 5500 }); }, 1300);
        if (e.type === 'rank') later(() => { const s = getSave(); if (s) { play('level', on); toast(`Promoção: ${CLASSES[s.cls].ranks[e.rank]}`, { body: 'Sua arma e seu traje evoluíram', color: CLASSES[s.cls].color, ms: 8000 }); } }, 2100);
        if (e.type === 'achievement') later(() => toast(`Conquista: ${ACHIEVEMENTS.find(a => a.key === e.key)?.name}`, { body: ACHIEVEMENTS.find(a => a.key === e.key)?.how, color: theme.gold }), 1700);
        if (e.type === 'loot') later(() => { play('level', on); setLoot(e); }, 2600);
      } }); const t = timers.current; return () => { off(); t.forEach(clearTimeout); }; }, []);
  const it = loot?.item ? itemOf(loot.item) : null;
  return <>
    <View pointerEvents="box-none" aria-live="polite" style={{ position: 'absolute', left: wide ? 24 : 12, right: wide ? panel + 40 : 12, bottom: wide ? 24 : height - stageH + 22, gap: 8, alignItems: wide ? 'flex-start' : 'stretch', zIndex: 30 }}>
      {list.slice(wide ? -3 : -2).map(t => <Rise key={t.id}><Box line={t.color} n={3} inner={{ paddingLeft: 16, paddingRight: 8, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 52 }}><View style={{ flexShrink: 1, flexGrow: 1 }}><T size={14} bold tone="ink">{t.title}</T>{t.body && <T size={12} tone="muted">{t.body}</T>}</View>{t.undo?.live() && <Btn small kind="ghost" label="desfazer" onPress={() => { t.undo!.run(); close(t.id); }} />}</Box></Rise>)}
    </View>
    {loot && <View role="dialog" aria-modal aria-label="Chefe derrotado" style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(8,9,18,.78)', alignItems: 'center', justifyContent: 'center', padding: 20, zIndex: 40 }}><Rise style={{ width: '100%', maxWidth: 440 }}><Box line={theme.gold} n={6} inner={{ padding: 28, alignItems: 'center' }}>
      <Px size={15} color={theme.gold} style={{ textAlign: 'center' }}>{bossOf(loot.boss).name} caiu!</Px><T style={{ textAlign: 'center', marginTop: 14 }}>Seus hábitos venceram a semana. Uma estátua foi para a prateleira e você ganhou {loot.coins} moedas e 100 de XP.</T>
      {it && <Box n={3} fill={theme.field} style={{ marginTop: 18, alignSelf: 'stretch' }} inner={{ padding: 16, alignItems: 'center' }}><T size={12} tone="muted">item raro</T><T size={17} bold tone="ink">{it.name}</T><T size={13} tone="muted" style={{ textAlign: 'center' }}>{it.note}</T></Box>}
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 22, flexWrap: 'wrap', justifyContent: 'center' }}>{it && <Btn kind="gold" label="colocar no quarto" onPress={() => { patch(s => equip(s, it.key)); setLoot(null); }} />}<Btn kind={it ? 'ghost' : 'primary'} label={it ? 'guardar' : 'continuar'} onPress={() => setLoot(null)} /></View>
    </Box></Rise></View>}
  </>;
}
