import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Redirect, router } from 'expo-router';
import { cloudReady, supabase } from '@/lib/supabase';
import { useCloud } from '@/lib/cloud';
import { getSave } from '@/lib/core/store';
import { useStage } from '@/lib/ui/stage';
import { Page, PanelFrame } from '@/components/game/Panel';
import { Btn, Field, Px, T } from '@/components/ui/kit';
export default function Login() {
  useStage('start'); const cloud = useCloud(); const [email, setEmail] = useState(''), [pass, setPass] = useState(''), [neu, setNeu] = useState(false), [msg, setMsg] = useState(''), [busy, setBusy] = useState(false);
  useEffect(() => { if (cloud.status === 'ok' || cloud.status === 'error') router.replace(getSave() ? '/home' : '/start'); }, [cloud.status]); if (!cloudReady || !supabase) return <Redirect href={getSave() ? '/home' : '/start'} />; const db = supabase;
  const go = async () => { if (!email.includes('@') || pass.length < 8) { setMsg('Use um e-mail válido e uma senha de 8 caracteres ou mais.'); return; } setBusy(true); setMsg(''); const r = neu ? await db.auth.signUp({ email, password: pass }) : await db.auth.signInWithPassword({ email, password: pass }); setBusy(false); if (r.error) setMsg(neu ? 'Não deu para criar a conta. Tente de novo em instantes.' : 'E-mail ou senha não conferem.'); else if (neu && !r.data.session) setMsg('Conta criada. Confirme pelo link que mandamos no seu e-mail.'); };
  return <PanelFrame><Page><View style={{ gap: 12 }}><Px size={15} accessibilityRole="header">{neu ? 'Criar conta' : 'Entrar'}</Px><T tone="muted">Seu quarto e seu progresso em qualquer aparelho.</T><Field aria-label="E-mail" placeholder="voce@exemplo.dev" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoComplete="email" /><Field aria-label="Senha" placeholder="senha" value={pass} onChangeText={setPass} secureTextEntry autoComplete={neu ? 'new-password' : 'current-password'} onSubmitEditing={go} />{!!msg && <T size={13} tone="gold" role="status">{msg}</T>}<Btn label={busy ? 'um instante…' : neu ? 'criar conta' : 'entrar'} disabled={busy} onPress={go} /><Btn kind="ghost" label={neu ? 'já tenho conta' : 'criar uma conta'} onPress={() => { setNeu(!neu); setMsg(''); }} /></View></Page></PanelFrame>;
}
