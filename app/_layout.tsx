import { Slot } from 'expo-router';
import { useFonts, PressStart2P_400Regular } from '@expo-google-fonts/press-start-2p';
import { JetBrainsMono_400Regular, JetBrainsMono_700Bold } from '@expo-google-fonts/jetbrains-mono';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { View } from 'react-native';
import { AuthProvider } from '@/lib/auth/AuthContext';
import { TerminalBackground } from '@/components/ui/TerminalBackground';
import { theme } from '@/lib/ui/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ PressStart2P_400Regular, JetBrainsMono_400Regular, JetBrainsMono_700Bold });

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  // O fundo animado vive AQUI, uma vez só. Antes era montado em (auth)/_layout
  // e em (app)/_layout: durante a transição os dois coexistiam, empilhando
  // camadas `position: fixed` de viewport inteira — cada uma com seu rAF.
  return (
    <AuthProvider>
      <View style={{ flex: 1, backgroundColor: theme.bg }}>
        <TerminalBackground />
        <View style={{ flex: 1, zIndex: 1 }}>
          <Slot />
        </View>
      </View>
    </AuthProvider>
  );
}
