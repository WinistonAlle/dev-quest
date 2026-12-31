import { useEffect, useMemo, useState } from 'react';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { DIFF } from '@/lib/core/catalog';
import { newSave } from '@/lib/core/game';
import { BODY, CLASS_KEYS, hatOf, outfitOf, type Body } from '@/lib/core/hero';
import { commit, useSave } from '@/lib/core/store';
import type { DevClass, Difficulty, Frequency } from '@/lib/core/types';
import { cloudReady } from '@/lib/supabase';
import { DIFF_COLOR, notch, theme, transition } from '@/lib/ui/theme';
import { setStage, useStage } from '@/lib/ui/stage';
import { Page, PanelFrame } from '@/components/game/Panel';
import { BodyEditor, ClassPicker, heroView, type HeroTab } from '@/components/game/Hero';
import { Bar, Btn, Field, Px, Rise, T } from '@/components/ui/kit';
type S = { name: string; diff: Difficulty; freq: Frequency };
const GOALS: Record<string, { label: string; habits: S[] }> = {
  code: { label: 'evoluir como dev', habits: [{ name: 'Codar 30 minutos', diff: 'medium', freq: 'daily' }, { name: 'Ler documentação', diff: 'easy', freq: 'daily' }, { name: 'Publicar algo no GitHub', diff: 'hard', freq: 'weekly' }] },
  body: { label: 'cuidar do corpo', habits: [{ name: 'Beber 2 litros de água', diff: 'easy', freq: 'daily' }, { name: 'Treinar', diff: 'hard', freq: 'daily' }, { name: 'Alongar as costas', diff: 'easy', freq: 'daily' }] },
  mind: { label: 'descansar a cabeça', habits: [{ name: 'Dormir antes da meia-noite', diff: 'hard', freq: 'daily' }, { name: 'Ficar 1 hora sem tela', diff: 'medium', freq: 'daily' }, { name: 'Ler 10 páginas', diff: 'medium', freq: 'daily' }] },
  order: { label: 'botar a vida em ordem', habits: [{ name: 'Planejar o dia', diff: 'easy', freq: 'daily' }, { name: 'Arrumar a mesa', diff: 'easy', freq: 'daily' }, { name: 'Organizar as contas', diff: 'medium', freq: 'weekly' }] },
};
export default function Start() {
  const q = useLocalSearchParams<{ nome?: string; classe?: string }>(); const save = useSave(); const [step, setStep] = useState(0), [name, setName] = useState(String(q.nome ?? '').slice(0, 20)), [body, setBody] = useState<Body>(BODY), [tab, setTab] = useState<HeroTab>('corpo'), [cls, setCls] = useState<DevClass>(CLASS_KEYS.find(c => c === q.classe) ?? 'frontend'), [goals, setGoals] = useState<string[]>([]), [off, setOff] = useState<string[]>([]);
  useStage(step === 0 ? 'avatar' : step === 1 ? heroView(tab) : 'start'); const hat = step !== 1 || tab === 'corpo'; useEffect(() => { setStage({ look: { body: JSON.stringify(body), cls, rank: step === 0 ? '1' : '0', outfit: outfitOf(cls), hat: hat ? hatOf(cls) : '' } }); }, [body, cls, hat, step]); useEffect(() => () => setStage({ look: null }), []);
  const sug = useMemo(() => goals.flatMap(g => GOALS[g].habits), [goals]); const picked = sug.filter(h => !off.includes(h.name)); if (save) return <Redirect href="/home" />;
  const finish = () => { commit(newSave(name, cls, goals, picked, new Date(), body)); router.replace('/home'); }; const ok = [true, !!name.trim(), goals.length > 0, true][step]; const next = () => { if (ok) { if (step < 3) setStep(step + 1); else finish(); } };
  const Opt = ({ on, onPress, title, sub, color = theme.green, role = 'radio' as const }: { on: boolean; onPress: () => void; title: string; sub?: string; color?: string; role?: 'radio' | 'checkbox' }) => <Pressable accessibilityRole={role} aria-checked={on} onPress={onPress} style={s => [{ flexDirection: 'row', gap: 14, alignItems: 'center', padding: 14, backgroundColor: on ? theme.raise : (s as { hovered?: boolean }).hovered ? theme.lineSoft : theme.field }, notch(3), transition('background-color', 120)] as StyleProp<ViewStyle>}><View style={[{ width: 18, height: 18, backgroundColor: on ? color : theme.line }, notch(2), transition('background-color', 120)]} /><View style={{ flex: 1 }}><T bold={on} tone="ink">{title}</T>{sub && <T size={12} tone="muted">{sub}</T>}</View></Pressable>;
  return <PanelFrame top={<View style={{ paddingHorizontal: 24, paddingTop: 20, paddingBottom: 12 }}><Bar label={`Passo ${step + 1} de 4`} value={step + 1} max={4} blocks={4} h={6} color={theme.green} /></View>}><Page><Rise key={step} style={{ gap: 12 }}>
    {step === 0 && <><Px size={15} accessibilityRole="header">Escolha sua classe</Px><T tone="muted">Cada uma machuca os chefes de um jeito. Dá para trocar depois, de graça.</T><ClassPicker value={cls} onChange={setCls} /></>}
    {step === 1 && <><Px size={15} accessibilityRole="header">Quem está jogando?</Px><Field aria-label="Seu nome" placeholder="nome do herói" value={name} onChangeText={setName} maxLength={20} onSubmitEditing={next} style={{ marginBottom: 6 }} /><BodyEditor value={body} onChange={setBody} tab={tab} setTab={setTab} /></>}
    {step === 2 && <><Px size={15} accessibilityRole="header">O que você quer melhorar?</Px><T tone="muted">Pode marcar mais de um.</T>{Object.entries(GOALS).map(([k, g]) => <Opt key={k} role="checkbox" on={goals.includes(k)} onPress={() => setGoals(goals.includes(k) ? goals.filter(x => x !== k) : [...goals, k])} title={g.label} />)}</>}
    {step === 3 && <><Px size={15} accessibilityRole="header">Seus primeiros golpes</Px><T tone="muted">Desmarque o que não combina com você. Comece com pouco: dois ou três já derrubam o primeiro chefe.</T>{sug.map(h => <Opt key={h.name} role="checkbox" color={DIFF_COLOR[h.diff]} on={!off.includes(h.name)} onPress={() => setOff(off.includes(h.name) ? off.filter(x => x !== h.name) : [...off, h.name])} title={h.name} sub={`${DIFF[h.diff].label}, ${h.freq === 'daily' ? 'todo dia' : 'uma vez por semana'}`} />)}</>}
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 }}>{step > 0 ? <Btn kind="ghost" label="voltar" onPress={() => setStep(step - 1)} /> : cloudReady ? <Btn kind="ghost" label="já tenho conta" onPress={() => router.navigate('/login')} /> : <View />}<Btn label={step === 3 ? 'entrar no quarto' : 'continuar'} disabled={!ok} onPress={next} /></View>
  </Rise></Page></PanelFrame>;
}
