import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import type { Body } from '@/lib/core/hero';
import { getSave, patch, useSave } from '@/lib/core/store';
import { setStage, useStage } from '@/lib/ui/stage';
import { Page } from '@/components/game/Panel';
import { BodyEditor, heroView, type HeroTab } from '@/components/game/Hero';
import { toast } from '@/components/game/Toasts';
import { Btn, Px, T } from '@/components/ui/kit';
export default function HeroScreen() {
  const save = useSave(), [body, setBody] = useState<Body>(() => getSave()?.body as Body), [tab, setTab] = useState<HeroTab>('corpo'); useStage(heroView(tab));
  // de perto, tira chapéu e máscara para o rosto aparecer
  useEffect(() => { setStage({ look: { body: JSON.stringify(body), ...(tab === 'corpo' ? {} : { hat: '', face: '' }) } }); }, [body, tab]); useEffect(() => () => setStage({ look: null }), []); if (!save) return null;
  return <Page><Px accessibilityRole="header">Seu herói</Px><T tone="muted" style={{ marginTop: 4, marginBottom: 16 }}>Mudar de aparência é sempre grátis. Arraste a cena para girar.</T><BodyEditor value={body} onChange={setBody} tab={tab} setTab={setTab} />
    <View style={{ flexDirection: 'row', gap: 8, marginTop: 26, justifyContent: 'flex-end' }}><Btn kind="ghost" label="cancelar" onPress={() => router.navigate('/profile')} /><Btn label="salvar visual" onPress={() => { patch(s => ({ ...s, body })); toast('Visual salvo'); router.navigate('/profile'); }} /></View></Page>;
}
