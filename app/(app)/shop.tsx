import { useEffect, useState } from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { AVATAR_SLOTS, ITEMS, RARITY, ROOMS, ROOM_SLOTS, SLOT_LABEL, bossOf, dealsOf, itemOf, priceOf, rarityOf, roomOf } from '@/lib/core/catalog';
import { buy, buyBlock, equip, levelInfo } from '@/lib/core/game';
import { dayKey } from '@/lib/core/dates';
import { getSave, patch, run, useSave } from '@/lib/core/store';
import type { Slot } from '@/lib/core/types';
import { CLASSES } from '@/lib/core/hero';
import type { ViewName } from '@/lib/room/engine';
import { notch, theme, transition } from '@/lib/ui/theme';
import { play } from '@/lib/ui/sound';
import { useStage } from '@/lib/ui/stage';
import { Page } from '@/components/game/Panel';
import { Thumb } from '@/components/game/Hero';
import { undoable } from '@/components/game/Toasts';
import { Btn, Chip, H, T } from '@/components/ui/kit';
const ALL = [...ROOM_SLOTS, ...AVATAR_SLOTS];
const Was = ({ v }: { v: number }) => <T size={12} tone="faint" style={{ textDecorationLine: 'line-through' }}>{v}</T>;
export default function Shop() {
  const q = useLocalSearchParams<{ slot?: string }>().slot as Slot | undefined; const [slot, setSlot] = useState<Slot>(q && ALL.includes(q) ? q : 'desk'), [pick, setPick] = useState<string | null>(null); const save = useSave();
  useEffect(() => { if (q && ALL.includes(q)) { setSlot(q); setPick(null); } }, [q]);
  useStage((slot === 'back' ? 'back' : slot === 'hat' || slot === 'face' ? 'face' : AVATAR_SLOTS.includes(slot) ? 'avatar' : slot) as ViewName, pick ? { [slot]: pick } : null); if (!save) return null;
  const today = dayKey(new Date()), deals = dealsOf(today), level = levelInfo(save.xp).level, you = AVATAR_SLOTS.includes(slot), here = roomOf(slot);
  const choose = (s: Slot, k: string | null = null) => { setSlot(s); setPick(k); play('tap', save.sound); };
  return <Page>
    <View accessibilityRole="radiogroup" aria-label="Onde" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>{ROOMS.map(r => <Chip key={r.key} label={level < r.level ? `${r.name} nv ${r.level}` : r.name} on={!you && here === r.key} onPress={() => choose(r.slots[0])} />)}<Chip label="você" on={you} onPress={() => choose('outfit')} /></View>
    <T size={12} tone="muted" style={{ marginTop: 10, marginBottom: 10 }}>{you ? 'Roupas e acessórios.' : ROOMS.find(r => r.key === here)!.note}{!you && level < ROOMS.find(r => r.key === here)!.level ? ' Dá para espiar antes de abrir.' : ''}</T>
    <View accessibilityRole="radiogroup" aria-label="O que trocar" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>{(you ? AVATAR_SLOTS : ROOMS.find(r => r.key === here)!.slots).map(s => <Chip key={s} label={SLOT_LABEL[s]} color={theme.cyan} on={slot === s} onPress={() => choose(s)} />)}</View>
    <View style={{ borderTopWidth: 1.5, borderTopColor: theme.line, marginTop: 6 }}>{ITEMS.filter(i => i.slot === slot).map(i => {
      const own = save.owned.includes(i.key), on = save.equipped[slot] === i.key, sel = pick === i.key, block = buyBlock(save, i.key); const cost = priceOf(i.key, today), rar = RARITY[rarityOf(i)]; const price = on ? 'em uso' : own ? 'seu' : i.loot ? 'chefe' : i.cls ? 'classe' : `${cost}`;
      return <View key={i.key} style={[{ borderBottomWidth: 1, borderBottomColor: theme.lineSoft, borderLeftWidth: 3, borderLeftColor: sel ? theme.green : 'transparent', backgroundColor: sel ? theme.raise : 'transparent' }, transition('background-color', 140)]}>
        <Pressable accessibilityRole="button" aria-expanded={sel} onPress={() => { setPick(sel ? null : i.key); play('tap', save.sound); }} style={s => ({ paddingVertical: 8, paddingHorizontal: 12, flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: (s as { hovered?: boolean }).hovered && !sel ? theme.lineSoft : 'transparent' }) as ViewStyle}>
          <View style={{ opacity: own || !block || block === 'coins' ? 1 : 0.45 }}><Thumb k={i.key} size={56} /></View><View style={{ flex: 1, minWidth: 0 }}><T size={15} bold={sel || on} tone="ink">{i.name}</T><T size={12} tone="muted"><T size={12} style={{ color: rar.color }}>{rar.name}</T>{i.note ? ` · ${i.note}` : ''}</T></View>{!own && cost < i.price && <Was v={i.price} />}<T size={13} bold tone={on ? 'green' : own ? 'muted' : i.loot || i.cls ? 'cyan' : block === 'level' ? 'muted' : 'gold'}>{price}</T></Pressable>
        {sel && <View style={{ paddingHorizontal: 12, paddingBottom: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}><T size={13} tone="muted" style={{ flex: 1 }}>{on ? AVATAR_SLOTS.includes(slot) ? 'Você está usando.' : 'Já está na sua casa.' : own ? 'Você já tem este item.' : block === 'loot' ? `Só cai ao derrotar ${bossOf(i.loot!).name}.` : block === 'class' ? `Vem de graça ao virar ${CLASSES[i.cls!].name}, no perfil.` : block === 'level' ? `Libera no nível ${i.level}.` : block === 'coins' ? `Faltam ${cost - save.coins} moedas.` : `Sobram ${save.coins - cost} moedas.`}</T>
          {own ? (!on || ['hat', 'face', 'back'].includes(slot)) && <Btn small label={on ? 'tirar' : 'usar'} onPress={() => { patch(s => equip(s, i.key)); setPick(null); play('buy', save.sound); }} /> : !block ? <Btn small kind="gold" label={`comprar por ${cost}`} onPress={() => { const before = run((s, now) => buy(s, i.key, now)); if (before) { play('buy', getSave()?.sound ?? true); setPick(null); undoable(`${i.name} é seu`, before, theme.gold); } }} /> : null}</View>}
      </View>; })}</View>
    <T size={12} tone="muted" style={{ marginTop: 14 }}>Toque em um item para ver no lugar antes de comprar.</T>
    <H right={<T size={12} tone="muted">trocam à meia-noite</T>}>Ofertas de hoje</H>
    <View nativeID="deals" style={{ flexDirection: 'row', gap: 8 }}>{Object.entries(deals).map(([k, v]) => { const i = itemOf(k)!, own = save.owned.includes(k); return <Pressable key={k} accessibilityRole="button" onPress={() => choose(i.slot, k)} style={s => [{ flex: 1, minWidth: 0, padding: 10, gap: 4, backgroundColor: (s as { hovered?: boolean }).hovered ? theme.line : theme.raise, opacity: own ? 0.55 : 1 }, notch(3), transition('background-color', 120)] as ViewStyle[]}><Thumb k={k} size={64} /><T size={13} bold tone="ink" numberOfLines={2}>{i.name}</T><View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', marginTop: 'auto' }}>{own ? <T size={12} tone="muted">já é seu</T> : <><T size={14} bold tone="gold">{v}</T><Was v={i.price} /></>}</View></Pressable>; })}</View>
  </Page>;
}
