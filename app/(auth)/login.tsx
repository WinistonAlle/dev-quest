import { useState } from 'react';
import { View, Text, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { showAlert } from '@/lib/ui/dialogs';
import { Link } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';
import { TerminalCard } from '@/components/ui/TerminalCard';
import { FadeIn } from '@/components/ui/FadeIn';
import { TypeLine } from '@/components/ui/TypeLine';
import { HoloFrame } from '@/components/ui/HoloFrame';
import { theme } from '@/lib/ui/theme';
import { PREVIEW, startPreviewSession } from '@/lib/dev/preview';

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
  marginBottom: 16,
} as const;

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    // preview: entra com o usuário de demonstração sem validar nem consultar o
    // Supabase — é o caminho para revisar o app sem ter conta.
    if (PREVIEW) {
      startPreviewSession();
      return;
    }
    if (!email || !password) {
      showAlert('Erro', 'Preencha email e senha.');
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) showAlert('Erro ao entrar', error.message);
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: 'transparent' }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} style={{ paddingHorizontal: 24 }}>
        <View style={{ flex: 1, justifyContent: 'center', paddingVertical: 48, width: '100%', maxWidth: 440, alignSelf: 'center' }}>
          <FadeIn style={{ alignItems: 'center', marginBottom: 24 }}>
            <TypeLine text="~/produtividade $ ./habit.exe" style={{ textAlign: 'center', marginBottom: 12 }} />
            <PixelText size="md" style={{ textAlign: 'center' }}>
              <Text style={{ color: theme.ink }}>habit</Text>
              <Text style={{ color: theme.green }}>.exe</Text>
            </PixelText>
          </FadeIn>

          <FadeIn delay={180}>
          <HoloFrame>
          <TerminalCard title="bash — ~/habit.exe/login">
            <Text style={label}>$ login --email</Text>
            <TextInput
              placeholder="voce@exemplo.dev"
              placeholderTextColor={theme.faint}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              selectionColor={theme.green}
              style={input}
            />

            <Text style={label}>$ login --senha</Text>
            <TextInput
              placeholder="••••••••"
              placeholderTextColor={theme.faint}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              selectionColor={theme.green}
              style={input}
            />

            <Button
              label={loading ? 'ENTRANDO...' : 'ENTRAR ⏎'}
              onPress={handleLogin}
              disabled={loading}
            />
          </TerminalCard>
          </HoloFrame>
          </FadeIn>

          <FadeIn delay={300}>
          <Link href="/(auth)/register" asChild>
            <Button label="CRIAR CONTA" variant="secondary" style={{ marginTop: 16 }} />
          </Link>
          </FadeIn>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
