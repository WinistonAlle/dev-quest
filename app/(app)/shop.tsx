import { useEffect, useState } from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { AVATAR_SLOTS, ITEMS, ROOM_SLOTS, SLOT_LABEL, bossOf } from '@/lib/core/catalog';
import { buy, buyBlock, equip } from '@/lib/core/game';
import { getSave, patch, run, useSave } from '@/lib/core/store';
import type { Slot } from '@/lib/core/types';
import { CLASSES } from '@/lib/core/hero';
import type { ViewName } from '@/lib/room/engine';
import { theme, transition } from '@/lib/ui/theme';
import { play } from '@/lib/ui/sound';
import { useStage } from '@/lib/ui/stage';
import { Page } from '@/components/game/Panel';
import { Thumb } from '@/components/game/Hero';
import { undoable } from '@/components/game/Toasts';
import { Btn, Chip, T } from '@/components/ui/kit';
const ALL = [...ROOM_SLOTS, ...AVATAR_SLOTS];
export default function Shop() {
  const q = useLocalSearchParams<{ slot?: string }>().slot as Slot | undefined; const [slot, setSlot] = useState<Slot>(q && ALL.includes(q) ? q : 'desk'), [pick, setPick] = useState<string | null>(null); const save = useSave();
  useEffect(() => { if (q && ALL.includes(q)) { setSlot(q); setPick(null); } }, [q]);
  useStage((slot === 'back' ? 'back' : slot === 'hat' || slot === 'face' ? 'face' : AVATAR_SLOTS.includes(slot) ? 'avatar' : slot) as ViewName, pick ? { [slot]: pick } : null); if (!save) return null;
  const choose = (s: Slot) => { setSlot(s); setPick(null); play('tap', save.sound); }; const group = (title: string, slots: Slot[]) => <View style={{ marginBottom: 14 }}><T size={12} tone="muted" style={{ marginBottom: 7 }}>{title}</T><View accessibilityRole="radiogroup" aria-label={title} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>{slots.map(s => <Chip key={s} label={SLOT_LABEL[s]} on={slot === s} onPress={() => choose(s)} />)}</View></View>;
  return <Page>{group('seu quarto', ROOM_SLOTS)}{group('você', AVATAR_SLOTS)}
    <View style={{ borderTopWidth: 1.5, borderTopColor: theme.line, marginTop: 6 }}>{ITEMS.filter(i => i.slot === slot).map(i => {
      const own = save.owned.includes(i.key), on = save.equipped[slot] === i.key, sel = pick === i.key, block = buyBlock(save, i.key); const price = on ? 'em uso' : own ? 'seu' : i.loot ? 'chefe' : i.cls ? 'classe' : `${i.price}`;
      return <View key={i.key} style={[{ borderBottomWidth: 1, borderBottomColor: theme.lineSoft, borderLeftWidth: 3, borderLeftColor: sel ? theme.green : 'transparent', backgroundColor: sel ? theme.raise : 'transparent' }, transition('background-color', 140)]}>
        <Pressable accessibilityRole="button" aria-expanded={sel} onPress={() => { setPick(sel ? null : i.key); play('tap', save.sound); }} style={s => ({ paddingVertical: 8, paddingHorizontal: 12, flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: (s as { hovered?: boolean }).hovered && !sel ? theme.lineSoft : 'transparent' }) as ViewStyle}>
          <View style={{ opacity: own || !block || block === 'coins' ? 1 : 0.45 }}><Thumb k={i.key} size={56} /></View><View style={{ flex: 1, minWidth: 0 }}><T size={15} bold={sel || on} tone="ink">{i.name}</T>{!!i.note && <T size={12} tone="muted">{i.note}</T>}</View><T size={13} bold tone={on ? 'green' : own ? 'muted' : i.loot || i.cls ? 'cyan' : block === 'level' ? 'muted' : 'gold'}>{price}</T></Pressable>
        {sel && <View style={{ paddingHorizontal: 12, paddingBottom: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}><T size={13} tone="muted" style={{ flex: 1 }}>{on ? AVATAR_SLOTS.includes(slot) ? 'Você está usando.' : 'Já está no seu quarto.' : own ? 'Você já tem este item.' : block === 'loot' ? `Só cai ao derrotar ${bossOf(i.loot!).name}.` : block === 'class' ? `Vem de graça ao virar ${CLASSES[i.cls!].name}, no perfil.` : block === 'level' ? `Libera no nível ${i.level}.` : block === 'coins' ? `Faltam ${i.price - save.coins} moedas.` : `Sobram ${save.coins - i.price} moedas.`}</T>
          {own ? (!on || ['hat', 'face', 'back'].includes(slot)) && <Btn small label={on ? 'tirar' : 'usar'} onPress={() => { patch(s => equip(s, i.key)); setPick(null); play('buy', save.sound); }} /> : !block ? <Btn small kind="gold" label={`comprar por ${i.price}`} onPress={() => { const before = run((s, now) => buy(s, i.key, now)); if (before) { play('buy', getSave()?.sound ?? true); setPick(null); undoable(`${i.name} é seu`, before, theme.gold); } }} /> : null}</View>}
      </View>; })}</View>
    <T size={12} tone="muted" style={{ marginTop: 14 }}>Toque em um item para ver no quarto antes de comprar.</T>
  </Page>;
}
