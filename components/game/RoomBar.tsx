// Relógio de verdade, troca de cômodo e a plaquinha do item que a pessoa tocou.
import { useEffect } from 'react';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { RARITY, ROOMS, itemOf, rarityOf } from '@/lib/core/catalog';
import { levelInfo } from '@/lib/core/game';
import type { Save } from '@/lib/core/types';
import { clockText, getDayPhase } from '@/lib/game/sky';
import { useSky } from '@/lib/weather';
import { setStage, useStageState } from '@/lib/ui/stage';
import { useLayout } from '@/lib/ui/layout';
import { notch, theme, transition } from '@/lib/ui/theme';
import { play } from '@/lib/ui/sound';
import { toast } from '@/components/game/Toasts';
import { Box, Btn, Rise, T } from '@/components/ui/kit';
const ICON = { morning: 'partly-sunny', day: 'sunny', sunset: 'cloudy-night', night: 'moon' } as const;
export function RoomBar({ save }: { save: Save }) {
  const { wide, panel, stageH, height } = useLayout(), { hour } = useSky(), { room, picked } = useStageState(); const level = levelInfo(save.xp).level, phase = getDayPhase(hour), night = phase === 'night' || phase === 'sunset'; const item = picked ? itemOf(save.equipped[picked] ?? '') : null;
  useEffect(() => { if (!picked) return; const t = setTimeout(() => setStage({ picked: null }), 6000); return () => clearTimeout(t); }, [picked]); useEffect(() => () => setStage({ picked: null }), []);
  const go = (r: (typeof ROOMS)[number]) => { if (level < r.level) { play('no', save.sound); toast(`${r.key === 'terraco' ? 'O' : 'A'} ${r.name} abre no nível ${r.level}`, { body: 'Cumpra hábitos para subir. Na loja já dá para espiar.', color: theme.cyan }); return; } play('tap', save.sound); setStage({ room: r.key, picked: null }); };
  return <View role="region" aria-label="Sua casa" pointerEvents="box-none" style={{ position: 'absolute', left: wide ? 24 : 8, right: wide ? panel + 40 : 8, bottom: wide ? 24 : height - stageH + 8, alignItems: 'center', gap: 8 }}>
    {item && <Rise key={item.key}><Box n={3} line={RARITY[rarityOf(item)].color} inner={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingLeft: 14, paddingRight: 8, paddingVertical: 6 }}><View style={{ flexShrink: 1 }}><T size={13} bold tone="ink" numberOfLines={1}>{item.name}</T><T size={11} style={{ color: RARITY[rarityOf(item)].color }}>{RARITY[rarityOf(item)].name}</T></View><Btn small label="trocar" accessibilityLabel={`Trocar ${item.name}`} onPress={() => router.navigate({ pathname: '/shop', params: { slot: item.slot } })} /></Box></Rise>}
    <Box nativeID="tour-rooms" n={3} inner={{ flexDirection: 'row', alignItems: 'center', padding: 4, gap: wide ? 4 : 2 }}>
      <View accessible aria-label={`Agora são ${clockText(hour)}`} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: wide ? 12 : 7 }}><Ionicons name={ICON[phase]} size={15} color={night ? '#b9c2ff' : theme.gold} /><T size={13} bold tone="ink">{clockText(hour)}</T></View>
      <View accessibilityRole="radiogroup" aria-label="Cômodo" style={{ flexDirection: 'row', gap: 2 }}>{ROOMS.map(r => { const on = room === r.key, lock = level < r.level; return <Pressable key={r.key} accessibilityRole="radio" aria-checked={on} aria-label={lock ? `${r.name}, abre no nível ${r.level}` : r.name} onPress={() => go(r)} style={s => [{ minHeight: 38, paddingHorizontal: wide ? 14 : 8, flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: on ? theme.green : (s as { hovered?: boolean }).hovered ? theme.line : 'transparent', transform: [{ translateY: s.pressed ? 1 : 0 }] }, notch(2), transition('background-color, transform', 120)] as StyleProp<ViewStyle>}>{lock && <Ionicons name="lock-closed" size={11} color={theme.muted} />}<T size={wide ? 13 : 12} bold={on} style={{ color: on ? theme.greenInk : theme.muted }}>{lock && !wide ? `nv ${r.level}` : r.name}{lock && wide ? ` nv ${r.level}` : ''}</T></Pressable>; })}</View>
    </Box>
  </View>;
}
