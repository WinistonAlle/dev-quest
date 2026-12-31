import { useState } from 'react';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { DIFF } from '@/lib/core/catalog';
import { dayKey } from '@/lib/core/dates';
import { addHabit, addTodo, completeHabit, completeTodo, editHabit, isDone, liveStreak, questProgress, removeHabit, removeTodo } from '@/lib/core/game';
import { patch, run, useSave } from '@/lib/core/store';
import type { Difficulty, Frequency, Habit } from '@/lib/core/types';
import { DIFF_COLOR, notch, theme, transition } from '@/lib/ui/theme';
import { play } from '@/lib/ui/sound';
import { useStage } from '@/lib/ui/stage';
import { Page } from '@/components/game/Panel';
import { undoable } from '@/components/game/Toasts';
import { Bar, Btn, Chip, DiffPicker, Field, H, Rise, T } from '@/components/ui/kit';

function Row({ name, diff, meta, done, onCheck, onMore, open }: { name: string; diff: Difficulty; meta: string; done: boolean; onCheck: () => void; onMore: () => void; open: boolean }) {
  const c = DIFF_COLOR[diff];
  return <View style={{ flexDirection: 'row', alignItems: 'stretch', borderBottomWidth: open ? 0 : 1, borderBottomColor: theme.lineSoft }}>
    <Pressable accessibilityRole="checkbox" aria-checked={done} aria-label={`${name}, ${DIFF[diff].label}`} disabled={done} onPress={onCheck} style={s => [{ flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 13, paddingHorizontal: 6, backgroundColor: (s as { hovered?: boolean }).hovered && !done ? theme.raise : 'transparent' }, transition('background-color', 120)] as StyleProp<ViewStyle>}>{s => <>
      <View style={[{ width: 28, height: 28, backgroundColor: done ? theme.green : c, padding: 2, transform: [{ scale: s.pressed ? 0.86 : 1 }] }, notch(2), transition('background-color, transform', 160)]}><View style={[{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? theme.green : theme.panel }, notch(2)]}>{done && <Ionicons name="checkmark-sharp" size={18} color={theme.greenInk} />}</View></View>
      <View style={{ flex: 1, minWidth: 0 }}><T size={15} tone={done ? 'faint' : 'ink'} style={{ textDecorationLine: done ? 'line-through' : 'none' }}>{name}</T><T size={12} tone="muted"><T size={12} style={{ color: done ? theme.faint : c }}>{DIFF[diff].label}</T>{meta}</T></View></>}
    </Pressable>
    <Pressable accessibilityRole="button" aria-label={`Opções de ${name}`} aria-expanded={open} onPress={onMore} style={{ width: 44, alignItems: 'center', justifyContent: 'center' }}><Ionicons name={open ? 'close' : 'ellipsis-vertical'} size={18} color={theme.muted} /></Pressable>
  </View>;
}
function Editor({ h, close }: { h: Habit; close: () => void }) {
  const [name, setName] = useState(h.name), [diff, setDiff] = useState(h.diff), [freq, setFreq] = useState(h.freq);
  return <Rise style={{ gap: 10, paddingBottom: 16, paddingHorizontal: 6, borderBottomWidth: 1, borderBottomColor: theme.lineSoft }}><Field aria-label="Nome do hábito" value={name} onChangeText={setName} maxLength={60} /><DiffPicker value={diff} onChange={setDiff} /><Freq value={freq} onChange={setFreq} />
    <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'space-between' }}><Btn small kind="danger" label="excluir" onPress={() => { undoable(`"${h.name}" excluído`, patch((s, now) => removeHabit(s, h.id, now))); close(); }} /><Btn small label="salvar" onPress={() => { run((s, now) => editHabit(s, h.id, { name, diff, freq }, now)); close(); }} /></View></Rise>;
}
const Freq = ({ value, onChange }: { value: Frequency; onChange: (f: Frequency) => void }) => <View accessibilityRole="radiogroup" aria-label="Frequência" style={{ flexDirection: 'row', gap: 6 }}><Chip label="todo dia" color={theme.cyan} on={value === 'daily'} onPress={() => onChange('daily')} /><Chip label="1x por semana" color={theme.cyan} on={value === 'weekly'} onPress={() => onChange('weekly')} /></View>;

export default function Home() {
  useStage('room'); const save = useSave(); const [tab, setTab] = useState<'habit' | 'todo'>('habit'), [open, setOpen] = useState<string | null>(null), [name, setName] = useState(''), [diff, setDiff] = useState<Difficulty>('medium'), [freq, setFreq] = useState<Frequency>('daily'); if (!save) return null;
  const now = new Date(), today = dayKey(now); const list = [...save.habits].sort((a, b) => +isDone(a, today) - +isDone(b, today)); const done = save.habits.filter(h => isDone(h, today)).length; const quests = questProgress(save, today);
  const add = () => { if (!name.trim()) return; play('tap', save.sound); if (tab === 'habit') run((s, n) => addHabit(s, name, freq, diff, n)); else patch((s, n) => addTodo(s, name, diff, n)); setName(''); };
  return <Page>
    <T size={20} bold tone="ink" accessibilityRole="header">{done && done === save.habits.length ? 'Tudo feito por hoje.' : `Bora, ${save.name}.`}</T>
    <T size={13} tone="muted" style={{ marginBottom: 14 }}>{now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}{save.habits.length ? ` · ${done} de ${save.habits.length} hábitos` : ''}</T>
    {save.habits.length > 0 && <Bar label="Hábitos de hoje" value={done} max={save.habits.length} color={theme.green} blocks={Math.min(24, save.habits.length * Math.max(1, Math.floor(20 / save.habits.length)))} />}
    <View style={{ flexDirection: 'row', gap: 6, marginTop: 22, marginBottom: 6 }}><Chip label={`hábitos ${save.habits.length}`} on={tab === 'habit'} onPress={() => { setTab('habit'); setOpen(null); }} /><Chip label={`tarefas ${save.todos.length}`} on={tab === 'todo'} onPress={() => { setTab('todo'); setOpen(null); }} /></View>
    <View nativeID="tour-habits">
      {tab === 'habit' && list.map(h => { const st = liveStreak(h, today); return <View key={h.id}><Row name={h.name} diff={h.diff} done={isDone(h, today)} open={open === h.id} meta={`${h.freq === 'weekly' ? ' · semanal' : ''}${st > 1 ? ` · ${st} ${h.freq === 'weekly' ? 'semanas' : 'dias'} seguidos` : ''}`} onCheck={() => undoable(`"${h.name}" concluído`, run((s, n) => completeHabit(s, h.id, n)))} onMore={() => setOpen(open === h.id ? null : h.id)} />{open === h.id && <Editor h={h} close={() => setOpen(null)} />}</View>; })}
      {tab === 'todo' && save.todos.map(t => <View key={t.id}><Row name={t.name} diff={t.diff} done={false} open={open === t.id} meta={` · vale ${DIFF[t.diff].todo[0]} moedas`} onCheck={() => undoable(`"${t.name}" concluída`, run((s, n) => completeTodo(s, t.id, n)))} onMore={() => setOpen(open === t.id ? null : t.id)} />{open === t.id && <View style={{ paddingBottom: 14, alignItems: 'flex-start', borderBottomWidth: 1, borderBottomColor: theme.lineSoft }}><Btn small kind="danger" label="excluir tarefa" onPress={() => { undoable(`"${t.name}" excluída`, patch(s => removeTodo(s, t.id))); setOpen(null); }} /></View>}</View>)}
      {(tab === 'habit' ? save.habits : save.todos).length === 0 && <T tone="muted" style={{ paddingVertical: 22 }}>{tab === 'habit' ? 'Nenhum hábito ainda. Crie o primeiro aqui embaixo: sem ele, o chefe da semana vence.' : 'Nenhuma tarefa aberta. Tarefa é coisa de uma vez só e paga mais que hábito.'}</T>}
    </View>
    <View nativeID="tour-add" style={{ gap: 10, marginTop: 18 }}>
      <View style={{ flexDirection: 'row', gap: 8 }}><Field style={{ flex: 1 }} aria-label={tab === 'habit' ? 'Novo hábito' : 'Nova tarefa'} placeholder={tab === 'habit' ? '$ novo hábito' : '$ nova tarefa'} value={name} onChangeText={setName} onSubmitEditing={add} maxLength={tab === 'habit' ? 60 : 80} returnKeyType="done" submitBehavior="submit" /><Btn label="criar" onPress={add} disabled={!name.trim()} /></View>
      {name.trim().length > 0 && <Rise style={{ gap: 8 }}><DiffPicker value={diff} onChange={setDiff} />{tab === 'habit' && <Freq value={freq} onChange={setFreq} />}</Rise>}
    </View>
    <H>Missões de hoje</H>
    {quests.map(q => <View key={q.key} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 7 }}><View style={[{ width: 14, height: 14, backgroundColor: q.done ? theme.cyan : theme.line }, notch(1)]} /><T style={{ flex: 1 }} tone={q.done ? 'faint' : 'text'}>{q.name}</T><T size={12} tone={q.done ? 'cyan' : 'muted'}>{q.done ? 'cumprida' : `${q.value}/${q.goal}`}</T><T size={13} tone={q.done ? 'faint' : 'gold'} style={{ width: 34, textAlign: 'right' }}>+{q.coins}</T></View>)}
  </Page>;
}
