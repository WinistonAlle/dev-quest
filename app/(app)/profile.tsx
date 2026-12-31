import { useState } from 'react';
import { Platform, View } from 'react-native';
import { router } from 'expo-router';
import { ACHIEVEMENTS, CLASSES } from '@/lib/core/catalog';
import { addDays, dayKey, weekKey } from '@/lib/core/dates';
import { levelInfo, reviveSave } from '@/lib/core/game';
import { commit, diskOk, patch, useSave, wipe } from '@/lib/core/store';
import type { DevClass, Save } from '@/lib/core/types';
import { useCloud } from '@/lib/cloud';
import { supabase } from '@/lib/supabase';
import { enableWeather } from '@/lib/weather';
import { notch, theme } from '@/lib/ui/theme';
import { useStage } from '@/lib/ui/stage';
import { Page } from '@/components/game/Panel';
import { toast } from '@/components/game/Toasts';
import { Btn, Chip, Field, H, Px, T } from '@/components/ui/kit';

const WEEKS = 17; const HEAT = [theme.lineSoft, '#0c5a3a', '#07945a', '#03c974', theme.green];
function Heat({ save, today }: { save: Save; today: string }) {
  const first = addDays(weekKey(today), -7 * (WEEKS - 1)); let total = 0; const cols = Array.from({ length: WEEKS }, (_, w) => Array.from({ length: 7 }, (_, d) => { const k = addDays(first, w * 7 + d), l = save.log[k], n = (l?.habits ?? 0) + (l?.todos ?? 0); total += n; return { k, n }; }));
  return <View><View role="img" aria-label={`${total} conclusões nas últimas ${WEEKS} semanas`} style={{ flexDirection: 'row', gap: 4 }}>{cols.map((c, i) => <View key={i} style={{ flex: 1, gap: 4 }}>{c.map(d => <View key={d.k} {...(Platform.OS === 'web' ? { title: `${d.k.split('-').reverse().join('/')}: ${d.n}` } : {}) as object} style={[{ aspectRatio: 1, backgroundColor: HEAT[Math.min(4, d.n)], opacity: d.k > today ? 0.25 : 1 }, notch(1)]} />)}</View>)}</View><T size={12} tone="muted" style={{ marginTop: 8 }}>{total} {total === 1 ? 'conclusão' : 'conclusões'} em {WEEKS} semanas</T></View>;
}
export default function Profile() {
  useStage('avatar'); const save = useSave(), cloud = useCloud(); const [name, setName] = useState(save?.name ?? ''), [sure, setSure] = useState(false); if (!save) return null; const today = dayKey(new Date()), lv = levelInfo(save.xp);
  const backup = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(save)], { type: 'application/json' })); a.download = `habit-exe-${today}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  const restore = () => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'application/json,.json'; i.onchange = async () => { try { const s = reviveSave(JSON.parse(await i.files![0].text()), new Date()); if (!s) throw 0; commit(s); toast('Backup restaurado'); } catch { toast('Este arquivo não é um backup do habit.exe', { color: theme.red }); } }; i.click(); };
  const stats: [string, string | number][] = [['hábitos cumpridos', save.stats.habits], ['tarefas fechadas', save.stats.todos], ['maior sequência', `${save.streak.best} ${save.streak.best === 1 ? 'dia' : 'dias'}`], ['dano total', save.stats.damage], ['golpes críticos', save.stats.crits], ['chefes derrotados', save.trophies.length]];
  return <Page>
    <Px size={16} accessibilityRole="header">{save.name}</Px><T tone="muted" style={{ marginTop: 4, marginBottom: 14 }}>{CLASSES[save.cls].name}, nível {lv.level}, jogando desde {save.createdAt.split('-').reverse().join('/')}</T><Btn small kind="ghost" label="mudar visual" style={{ alignSelf: 'flex-start' }} onPress={() => router.navigate({ pathname: '/shop', params: { slot: 'hair' } })} />
    <H>Seu histórico</H><Heat save={save} today={today} />
    <View style={{ marginTop: 16 }}>{stats.map(([l, v]) => <View key={l} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: theme.lineSoft }}><T tone="muted">{l}</T><T bold tone="ink">{v}</T></View>)}</View>
    <H right={<T size={13} tone="muted">{Object.keys(save.achievements).length} de {ACHIEVEMENTS.length}</T>}>Conquistas</H>
    {[...ACHIEVEMENTS].sort((a, b) => +!save.achievements[a.key] - +!save.achievements[b.key]).map(a => { const at = save.achievements[a.key]; return <View key={a.key} style={{ flexDirection: 'row', gap: 14, paddingVertical: 9, alignItems: 'center' }}><View style={[{ width: 26, height: 26, backgroundColor: at ? theme.gold : theme.lineSoft, alignItems: 'center', justifyContent: 'center' }, notch(2)]}><T size={13} bold style={{ color: at ? theme.greenInk : theme.faint }}>{at ? '★' : '?'}</T></View><View style={{ flex: 1 }}><T bold={!!at} tone={at ? 'ink' : 'muted'}>{a.name}</T><T size={12} tone="muted">{a.how}</T></View></View>; })}
    <H>Classe</H><View accessibilityRole="radiogroup" aria-label="Classe" style={{ flexDirection: 'row', gap: 6 }}>{(Object.keys(CLASSES) as DevClass[]).map(c => <Chip key={c} label={CLASSES[c].name} on={save.cls === c} onPress={() => patch(s => ({ ...s, cls: c }))} />)}</View><T size={13} tone="muted" style={{ marginTop: 8 }}>{CLASSES[save.cls].perk}.</T>
    <H>Ajustes</H>
    <View style={{ gap: 14 }}>
      <View style={{ flexDirection: 'row', gap: 8 }}><Field style={{ flex: 1 }} aria-label="Seu nome" value={name} onChangeText={setName} maxLength={20} /><Btn label="salvar" disabled={!name.trim() || name.trim() === save.name} onPress={() => { patch(s => ({ ...s, name: name.trim() })); toast('Nome salvo'); }} /></View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}><Btn small kind="ghost" label={save.sound ? 'som ligado' : 'som desligado'} onPress={() => patch(s => ({ ...s, sound: !s.sound }))} /><Btn small kind="ghost" label="usar o clima da minha cidade" onPress={async () => { const w = await enableWeather(); toast(w ? 'A janela agora mostra o seu céu' : 'Não deu para ler sua localização', { color: w ? theme.green : theme.red }); }} /><Btn small kind="ghost" label="rever o tour" onPress={() => { patch(s => ({ ...s, tour: false })); router.navigate('/home'); }} /></View>
    </View>
    <H>Seu save</H>
    <T size={13} tone={diskOk() ? 'muted' : 'red'} style={{ marginBottom: 12 }}>{!diskOk() ? 'O navegador não deixou gravar. Baixe um backup antes de fechar a página.' : cloud.status === 'off' ? 'Tudo fica gravado neste navegador. Se for trocar de aparelho ou limpar os dados, baixe um backup.' : cloud.status === 'ok' ? `Salvo na conta ${cloud.email}.` : cloud.status === 'syncing' ? 'Sincronizando…' : cloud.status === 'error' ? 'A nuvem não respondeu. Seu progresso está seguro neste aparelho.' : 'Entre em uma conta para jogar em mais de um aparelho.'}</T>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>{Platform.OS === 'web' && <><Btn small kind="ghost" label="baixar backup" onPress={backup} /><Btn small kind="ghost" label="restaurar backup" onPress={restore} /></>}{cloud.status === 'out' && <Btn small label="entrar na conta" onPress={() => router.navigate('/login')} />}{cloud.email && <Btn small kind="ghost" label="sair da conta" onPress={async () => { await supabase?.auth.signOut(); wipe(); router.replace('/start'); }} />}</View>
    <View style={{ marginTop: 22, flexDirection: 'row', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>{sure ? <><T size={13} tone="red">Apagar tudo deste aparelho?</T><Btn small kind="danger" label="apagar" onPress={() => { wipe(); router.replace('/start'); }} /><Btn small kind="ghost" label="cancelar" onPress={() => setSure(false)} /></> : !cloud.email && <Btn small kind="danger" label="recomeçar do zero" onPress={() => setSure(true)} />}</View>
  </Page>;
}
