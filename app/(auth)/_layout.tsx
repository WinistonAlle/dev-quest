import { Redirect, Slot } from 'expo-router';
import { useAuth } from '@/lib/auth/AuthContext';
import { View, ActivityIndicator } from 'react-native';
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

  // O fundo animado é montado na raiz (app/_layout.tsx), uma instância só.
  return <Slot />;
}
