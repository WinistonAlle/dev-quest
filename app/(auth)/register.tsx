import { useState } from 'react';
import { View, Text, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { showAlert } from '@/lib/ui/dialogs';
import { Link, router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';
import { TerminalCard } from '@/components/ui/TerminalCard';
import { FadeIn } from '@/components/ui/FadeIn';
import { TypeLine } from '@/components/ui/TypeLine';
import { theme } from '@/lib/ui/theme';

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

export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!email || !password) {
      showAlert('Erro', 'Preencha email e senha.');
      return;
    }
    if (password.length < 6) {
      showAlert('Erro', 'Senha deve ter pelo menos 6 caracteres.');
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signUp({ email, password });
    setLoading(false);
    if (error) {
      showAlert('Erro ao criar conta', error.message);
    } else {
      router.replace('/(auth)/onboarding/goals');
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: 'transparent' }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} style={{ paddingHorizontal: 24 }}>
        <View style={{ flex: 1, justifyContent: 'center', paddingVertical: 48, width: '100%', maxWidth: 440, alignSelf: 'center' }}>
          <FadeIn style={{ alignItems: 'center', marginBottom: 24 }}>
            <TypeLine text="~/produtividade $ ./habit.exe --init" style={{ textAlign: 'center', marginBottom: 12 }} />
            <PixelText size="md" style={{ color: theme.ink, textAlign: 'center' }}>
              CRIAR CONTA
            </PixelText>
          </FadeIn>

          <FadeIn delay={180}>
          <TerminalCard title="bash — ~/habit.exe/register">
            <Text style={label}>$ register --email</Text>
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

            <Text style={label}>$ register --senha (mín. 6 caracteres)</Text>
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
              label={loading ? 'CRIANDO...' : 'COMEÇAR GRÁTIS ⏎'}
              onPress={handleRegister}
              disabled={loading}
            />
          </TerminalCard>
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
