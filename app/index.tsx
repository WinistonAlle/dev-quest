import { useEffect } from 'react';
import { Platform, View, ActivityIndicator } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '@/lib/auth/AuthContext';

// Raiz do site: logado vai pra home do app; deslogado no web vê a landing
// estática (public/landing.html); no nativo (sem landing) cai no login.
export default function Index() {
  const { session, loading } = useAuth();

  const showLanding = !loading && !session && Platform.OS === 'web';

  useEffect(() => {
    if (showLanding) {
      window.location.replace('/landing.html');
    }
  }, [showLanding]);

  if (!loading && session) return <Redirect href="/(app)/home" />;
  if (!loading && !session && Platform.OS !== 'web') return <Redirect href="/login" />;

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0d0e16' }}>
      <ActivityIndicator color="#00ff88" />
    </View>
  );
}
