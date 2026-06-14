import { Redirect, Slot } from 'expo-router';
import { useAuth } from '@/lib/auth/AuthContext';
import { View, ActivityIndicator } from 'react-native';
import { TerminalBackground } from '@/components/ui/TerminalBackground';
import { theme } from '@/lib/ui/theme';

export default function AuthLayout() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.bg }}>
        <ActivityIndicator color={theme.green} />
      </View>
    );
  }

  if (session) {
    return <Redirect href="/(app)/home" />;
  }

  // Fundo animado compartilhado por login, register e onboarding.
  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <TerminalBackground />
      <View style={{ flex: 1, zIndex: 1 }}>
        <Slot />
      </View>
    </View>
  );
}
