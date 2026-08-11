import { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, KeyboardAvoidingView, Platform, ScrollView, Pressable } from 'react-native';
import { showAlert } from '@/lib/ui/dialogs';
import { Link, router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';
import { TerminalCard } from '@/components/ui/TerminalCard';
import { FadeIn } from '@/components/ui/FadeIn';
import { TypeLine } from '@/components/ui/TypeLine';
import { HoloFrame } from '@/components/ui/HoloFrame';
import { theme } from '@/lib/ui/theme';
import {
  normalizeUsername,
  validateUsername,
  validateEmail,
  validatePassword,
  validateConfirm,
  passwordStrength,
} from '@/lib/auth/validation';

const label = {
  fontFamily: theme.mono,
  color: theme.muted,
  fontSize: 12,
  marginBottom: 8,
} as const;

const input = {
  backgroundColor: theme.field,
  borderWidth: 1,
  borderColor: theme.line,
  paddingHorizontal: 14,
  paddingVertical: 12,
  color: theme.ink,
  fontFamily: theme.mono,
  fontSize: 14,
} as const;

const hint = {
  fontFamily: theme.mono,
  fontSize: 11,
  marginTop: 6,
  marginBottom: 16,
} as const;

type UserCheck = 'idle' | 'checking' | 'free' | 'taken' | 'unknown';

/** Linha de retorno abaixo do campo, no estilo do waitlist da landing. */
function Hint({ error, ok, children }: { error?: boolean; ok?: boolean; children: React.ReactNode }) {
  return (
    <Text style={[hint, { color: error ? theme.red : ok ? theme.green : theme.faint }]}>
      {children}
    </Text>
  );
}

export default function RegisterScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  // só mostra erro de um campo depois que o usuário saiu dele ou tentou enviar
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [userCheck, setUserCheck] = useState<UserCheck>('idle');

  const errors = {
    username: validateUsername(username),
    email: validateEmail(email),
    password: validatePassword(password),
    confirm: validateConfirm(password, confirm),
  };
  const strength = passwordStrength(password);
  const canSubmit = !Object.values(errors).some(Boolean) && userCheck !== 'taken' && !loading;

  // disponibilidade do username, com debounce. Depende da RPC username_available
  // (migration 004) — se ela não existir, o estado vira 'unknown' e o cadastro
  // segue: quem dá a palavra final é a constraint unique do banco.
  const seq = useRef(0);
  useEffect(() => {
    if (validateUsername(username)) { setUserCheck('idle'); return; }
    setUserCheck('checking');
    const mine = ++seq.current;
    const t = setTimeout(async () => {
      const { data, error } = await supabase.rpc('username_available', { candidate: username });
      if (mine !== seq.current) return;   // resposta obsoleta, ignora
      if (error) setUserCheck('unknown');
      else setUserCheck(data ? 'free' : 'taken');
    }, 450);
    return () => clearTimeout(t);
  }, [username]);

  async function handleRegister() {
    setTouched({ username: true, email: true, password: true, confirm: true });
    if (Object.values(errors).some(Boolean)) return;

    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      // o trigger handle_new_user (migration 004) copia isto para profiles
      options: { data: { username } },
    });

    if (error) {
      setLoading(false);
      const dup = /duplicate key|already registered|profiles_username/i.test(error.message);
      showAlert('Erro ao criar conta', dup ? 'Usuário ou e-mail já cadastrado.' : error.message);
      return;
    }

    // Rede de segurança: se a 004 ainda não foi aplicada, o trigger não gravou o
    // username. Com sessão na mão dá para gravar direto (a policy de update
    // permite a própria linha). Sem sessão (e-mail exige confirmação), só o
    // trigger resolve — por isso o metadata acima.
    if (data.session) {
      await supabase.from('profiles').update({ username }).eq('id', data.session.user.id);
    }

    setLoading(false);
    router.replace('/(auth)/onboarding/goals');
  }

  const userHint = () => {
    if (touched.username && errors.username) return <Hint error>✘ {errors.username}</Hint>;
    if (userCheck === 'checking') return <Hint>verificando…</Hint>;
    if (userCheck === 'free') return <Hint ok>✔ @{username} está livre</Hint>;
    if (userCheck === 'taken') return <Hint error>✘ @{username} já está em uso</Hint>;
    return <Hint>a-z, 0-9 e _ · 3 a 20 caracteres</Hint>;
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: 'transparent' }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} style={{ paddingHorizontal: 24 }}>
        <View style={{ flex: 1, justifyContent: 'center', paddingVertical: 48, width: '100%', maxWidth: 440, alignSelf: 'center' }}>
          <FadeIn style={{ alignItems: 'center', marginBottom: 24 }}>
            <TypeLine text="~/produtividade $ ./habit.exe --init" style={{ textAlign: 'center', marginBottom: 12 }} />
            <PixelText size="md" style={{ textAlign: 'center' }}>
              <Text style={{ color: theme.ink }}>habit</Text>
              <Text style={{ color: theme.green }}>.exe</Text>
            </PixelText>
          </FadeIn>

          <FadeIn delay={180}>
          <HoloFrame>
          <TerminalCard title="bash — ~/habit.exe/register">
            <Text style={label}>$ register --user</Text>
            <TextInput
              placeholder="seu_usuario"
              placeholderTextColor={theme.faint}
              value={username}
              onChangeText={(t) => setUsername(normalizeUsername(t))}
              onBlur={() => setTouched((s) => ({ ...s, username: true }))}
              autoCapitalize="none"
              autoCorrect={false}
              selectionColor={theme.green}
              style={[input, touched.username && errors.username ? { borderColor: theme.red } : null]}
            />
            {userHint()}

            <Text style={label}>$ register --email</Text>
            <TextInput
              placeholder="voce@exemplo.dev"
              placeholderTextColor={theme.faint}
              value={email}
              onChangeText={setEmail}
              onBlur={() => setTouched((s) => ({ ...s, email: true }))}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              selectionColor={theme.green}
              style={[input, touched.email && errors.email ? { borderColor: theme.red } : null]}
            />
            {touched.email && errors.email
              ? <Hint error>✘ {errors.email}</Hint>
              : <Hint>usado para entrar e recuperar a conta</Hint>}

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <Text style={[label, { marginBottom: 0 }]}>$ register --senha</Text>
              <Pressable onPress={() => setShowPass((s) => !s)} hitSlop={8}>
                <Text style={{ fontFamily: theme.mono, fontSize: 11, color: theme.muted }}>
                  {showPass ? '[ocultar]' : '[mostrar]'}
                </Text>
              </Pressable>
            </View>
            <TextInput
              placeholder="••••••••"
              placeholderTextColor={theme.faint}
              value={password}
              onChangeText={setPassword}
              onBlur={() => setTouched((s) => ({ ...s, password: true }))}
              secureTextEntry={!showPass}
              autoCapitalize="none"
              selectionColor={theme.green}
              style={[input, touched.password && errors.password ? { borderColor: theme.red } : null]}
            />
            {touched.password && errors.password ? (
              <Hint error>✘ {errors.password}</Hint>
            ) : (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6, marginBottom: 16 }}>
                {[0, 1, 2].map((i) => (
                  <View
                    key={i}
                    style={{
                      flex: 1, height: 3,
                      backgroundColor: i < strength.score
                        ? (strength.score === 3 ? theme.green : strength.score === 2 ? theme.gold : theme.red)
                        : theme.line,
                    }}
                  />
                ))}
                <Text style={{ fontFamily: theme.mono, fontSize: 11, color: theme.faint, marginLeft: 4 }}>
                  {password ? strength.label : `mín. 6`}
                </Text>
              </View>
            )}

            <Text style={label}>$ register --confirmar</Text>
            <TextInput
              placeholder="••••••••"
              placeholderTextColor={theme.faint}
              value={confirm}
              onChangeText={setConfirm}
              onBlur={() => setTouched((s) => ({ ...s, confirm: true }))}
              secureTextEntry={!showPass}
              autoCapitalize="none"
              selectionColor={theme.green}
              style={[input, touched.confirm && errors.confirm ? { borderColor: theme.red } : null]}
            />
            {touched.confirm && errors.confirm
              ? <Hint error>✘ {errors.confirm}</Hint>
              : confirm && !errors.confirm
                ? <Hint ok>✔ senhas conferem</Hint>
                : <Hint>repita para confirmar</Hint>}

            <Button
              label={loading ? 'CRIANDO...' : 'COMEÇAR GRÁTIS ⏎'}
              onPress={handleRegister}
              disabled={!canSubmit}
            />
          </TerminalCard>
          </HoloFrame>
          </FadeIn>

          <FadeIn delay={300}>
          <Link href="/(auth)/login" asChild>
            <Button label="JÁ TENHO CONTA" variant="secondary" style={{ marginTop: 16 }} />
          </Link>
          </FadeIn>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
