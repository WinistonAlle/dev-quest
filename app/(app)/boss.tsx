import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { BOSSES, CLASSES, bossOf, itemOf } from '@/lib/core/catalog';
import { dayKey, daysLeft } from '@/lib/core/dates';
import { damage, isDone } from '@/lib/core/game';
import { useSave } from '@/lib/core/store';
import type { ViewName } from '@/lib/room/engine';
import { DIFF_COLOR, notch, theme } from '@/lib/ui/theme';
import { useStage } from '@/lib/ui/stage';
import { Page } from '@/components/game/Panel';
import { Bar, Btn, H, Px, T } from '@/components/ui/kit';
export default function Boss() {
  const save = useSave(), [peek, setPeek] = useState(false); const b = save?.boss, def = b ? bossOf(b.kind) : null, loot = def ? itemOf(def.loot) : undefined;
  useStage(peek && loot ? ((loot.slot === 'accessory' ? 'avatar' : loot.slot) as ViewName) : 'boss', peek && loot ? { [loot.slot]: loot.key } : null); if (!save || !b || !def || !loot) return null;
  const today = dayKey(new Date()), left = daysLeft(today), open = save.habits.filter(h => !isDone(h, today));
  return <Page>
    <Px size={17} color={def.color} accessibilityRole="header">{def.name}</Px><T tone="muted" style={{ marginTop: 6 }}>{def.title}</T>
    {b.beaten ? <T tone="green" bold style={{ marginTop: 18 }}>Derrotado com {b.hits} {b.hits === 1 ? 'golpe' : 'golpes'}. {left === 1 ? 'Outro chefe chega amanhã.' : `Outro chefe chega em ${left} dias.`}</T> : <>
      <T style={{ marginTop: 14, fontStyle: 'italic' }}>{def.line}</T>
      <View style={{ marginTop: 18, gap: 7 }}><Bar label="Vida do chefe" value={b.hp} max={b.max} color={def.color} blocks={28} h={16} delay={620} /><View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><T size={13} tone="ink">{b.hp} de {b.max} de vida</T><T size={13} tone={left <= 2 ? 'red' : 'muted'}>{left === 1 ? 'foge hoje à meia-noite' : `foge em ${left} dias`}</T></View></View>
      <H>Seus próximos golpes</H>
      {open.length === 0 ? <T tone="muted">{save.habits.length ? 'Você já usou todos os golpes de hoje. Tarefas também machucam.' : 'Sem hábitos, sem golpes. Crie um na aba hoje.'}</T> : open.map(h => { const d = damage(save, h.diff, 'habit', false, today); return <View key={h.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: theme.lineSoft }}><View style={[{ width: 10, height: 10, backgroundColor: DIFF_COLOR[h.diff] }, notch(1)]} /><T style={{ flex: 1 }}>{h.name}</T><T bold tone={d.crit ? 'gold' : 'ink'}>{d.dmg} de dano{d.crit ? '!' : ''}</T></View>; })}
      <T size={13} tone="muted" style={{ marginTop: 12 }}>{CLASSES[save.cls].name}: {CLASSES[save.cls].perk.charAt(0).toLowerCase() + CLASSES[save.cls].perk.slice(1)}.</T></>}
    <H>Prêmio da semana</H>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}><View style={{ flex: 1 }}><T size={16} bold tone="gold">{loot.name}</T><T size={13} tone="muted">{save.owned.includes(loot.key) ? 'Já é seu. Desta vez o prêmio é 180 moedas.' : `${loot.note} Só cai deste chefe.`}</T></View><Btn small kind="ghost" label={peek ? 'voltar' : 'ver no quarto'} onPress={() => setPeek(!peek)} /></View>
    <H right={<T size={13} tone="muted">{save.trophies.length} de {BOSSES.length}</T>}>Prateleira de troféus</H>
    {BOSSES.map(x => { const won = save.trophies.includes(x.kind), known = won || x.kind === b.kind; return <Pressable key={x.kind} disabled style={{ flexDirection: 'row', gap: 12, alignItems: 'center', paddingVertical: 8 }}><View style={[{ width: 14, height: 14, backgroundColor: won ? x.color : theme.line }, notch(1)]} /><T style={{ flex: 1 }} tone={won ? 'ink' : 'muted'}>{known ? x.name : '???'}</T><T size={12} tone={won ? 'green' : 'faint'}>{won ? 'derrotado' : known ? 'agora' : 'ainda não apareceu'}</T></Pressable>; })}
  </Page>;
}
