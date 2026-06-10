import { useState } from 'react';
import { View, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { showAlert } from '@/lib/ui/dialogs';
import { Link } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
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
      style={{ flex: 1, backgroundColor: '#1a1a2e' }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} style={{ paddingHorizontal: 24 }}>
        <View style={{ flex: 1, justifyContent: 'center', paddingVertical: 48, gap: 16 }}>
          <PixelText size="lg" style={{ color: '#ffd700', textAlign: 'center', marginBottom: 32 }}>
            DEV QUEST
          </PixelText>

          <TextInput
            placeholder="Email"
            placeholderTextColor="#666"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            style={{
              backgroundColor: '#16213e',
              borderWidth: 1,
              borderColor: '#e0e0e0',
              paddingHorizontal: 16,
              paddingVertical: 12,
              color: '#e0e0e0',
              fontFamily: 'PressStart2P_400Regular',
              fontSize: 10,
            }}
          />

          <TextInput
            placeholder="Senha"
            placeholderTextColor="#666"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={{
              backgroundColor: '#16213e',
              borderWidth: 1,
              borderColor: '#e0e0e0',
              paddingHorizontal: 16,
              paddingVertical: 12,
              color: '#e0e0e0',
              fontFamily: 'PressStart2P_400Regular',
              fontSize: 10,
            }}
          />

          <Button
            label={loading ? 'Entrando...' : 'Entrar'}
            onPress={handleLogin}
            disabled={loading}
          />

          <Link href="/(auth)/register" asChild>
            <Button label="Criar conta" variant="secondary" />
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
