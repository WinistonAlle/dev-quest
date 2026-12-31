import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { bossOf } from '@/lib/core/catalog';
import { dayKey, daysLeft } from '@/lib/core/dates';
import { globalStreak, levelInfo } from '@/lib/core/game';
import type { Save } from '@/lib/core/types';
import { theme } from '@/lib/ui/theme';
import { useLayout } from '@/lib/ui/layout';
import { Bar, Box, Px, T } from '@/components/ui/kit';

const Stat = ({ v, l, color }: { v: string; l: string; color: string }) => <View accessible aria-label={`${v} ${l}`}><Px color={color}>{v}</Px><T size={11} tone="muted">{l}</T></View>;
export function Hud({ save }: { save: Save }) {
  const { wide, panel } = useLayout(); const today = dayKey(new Date()), lv = levelInfo(save.xp), b = save.boss, def = b ? bossOf(b.kind) : null, left = daysLeft(today);
  return <View role="region" aria-label="Seu progresso" pointerEvents="box-none" style={{ position: 'absolute', top: wide ? 20 : 10, left: wide ? 24 : 12, right: wide ? panel + 40 : 12, flexDirection: 'row', gap: wide ? 14 : 8, alignItems: 'stretch' }}>
    <Box nativeID="tour-hud" n={3} inner={{ paddingHorizontal: wide ? 16 : 10, paddingVertical: wide ? 11 : 8, justifyContent: 'center' }} style={{ flex: wide ? undefined : 1.25, minWidth: 0, minHeight: wide ? 84 : 58 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: wide ? 20 : 8, justifyContent: 'space-between' }}>
        <View style={{ width: wide ? 128 : 44 }}>{wide ? <T size={14} bold tone="ink">nível {lv.level}</T> : <T size={13} bold tone="ink">nv {lv.level}</T>}<View style={{ marginTop: 4 }}><Bar label={`Experiência: ${lv.current} de ${lv.required}`} value={lv.current} max={lv.required} color={theme.green} blocks={wide ? 16 : 6} h={7} /></View>{wide && <T size={11} tone="muted" style={{ marginTop: 3 }}>{lv.current}/{lv.required} xp</T>}</View>
        <Stat v={String(save.coins)} l="moedas" color={theme.gold} /><Stat v={String(globalStreak(save, today))} l={wide ? 'dias seguidos' : 'dias'} color={theme.red} />
      </View>
    </Box>
    {b && def && <Pressable nativeID="tour-boss" accessibilityRole="link" onPress={() => router.navigate('/boss')} style={{ flex: 1, minWidth: 0, maxWidth: wide ? 430 : undefined }}>
      <Box n={3} line={b.beaten ? theme.green : theme.line} style={{ flex: 1 }} inner={{ paddingHorizontal: wide ? 16 : 10, paddingVertical: wide ? 11 : 8, justifyContent: 'center' }}>
        {b.beaten ? <><T size={wide ? 14 : 12} bold tone="green" numberOfLines={1}>{def.name} caiu</T><T size={11} tone="muted" numberOfLines={1}>{left === 1 ? 'próximo chefe amanhã' : `próximo em ${left} dias`}</T></>
          : <><View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}><T size={wide ? 14 : 12} bold tone="ink" numberOfLines={1} style={{ flexShrink: 1 }}>{def.name}</T>{wide && <T size={12} tone={left <= 2 ? 'red' : 'muted'}>{left === 1 ? 'foge hoje' : `foge em ${left} dias`}</T>}</View>
            <View style={{ marginTop: 5 }}><Bar label="Vida do chefe" value={b.hp} max={b.max} color={def.color} blocks={wide ? 26 : 12} h={wide ? 12 : 8} delay={620} /></View>{wide && <T size={11} tone="muted" style={{ marginTop: 3 }}>{b.hp}/{b.max} de vida</T>}</>}
      </Box></Pressable>}
  </View>;
}
