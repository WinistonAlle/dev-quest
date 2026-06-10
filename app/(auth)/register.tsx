import { useState } from 'react';
import { View, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { showAlert } from '@/lib/ui/dialogs';
import { router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';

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
      style={{ flex: 1, backgroundColor: '#1a1a2e' }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} style={{ paddingHorizontal: 24 }}>
        <View style={{ flex: 1, justifyContent: 'center', paddingVertical: 48, gap: 16 }}>
          <PixelText size="md" style={{ color: '#ffd700', textAlign: 'center', marginBottom: 32 }}>
            CRIAR CONTA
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
            placeholder="Senha (mín. 6 caracteres)"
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
            label={loading ? 'Criando...' : 'Criar conta'}
            onPress={handleRegister}
            disabled={loading}
            variant="gold"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
