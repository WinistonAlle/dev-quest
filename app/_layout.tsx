import { useEffect } from 'react';
import { Platform, View } from 'react-native';
import { Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts, PressStart2P_400Regular } from '@expo-google-fonts/press-start-2p';
import { JetBrainsMono_400Regular, JetBrainsMono_700Bold } from '@expo-google-fonts/jetbrains-mono';
import { Stage } from '@/components/game/Stage';
import { Toasts } from '@/components/game/Toasts';
import { startCloud } from '@/lib/cloud';
import { tick } from '@/lib/core/store';
import { theme } from '@/lib/ui/theme';

SplashScreen.preventAutoHideAsync();
export default function Root() {
  const [ok, err] = useFonts({ PressStart2P_400Regular, JetBrainsMono_400Regular, JetBrainsMono_700Bold });
  useEffect(() => { if (ok || err) SplashScreen.hideAsync(); }, [ok, err]);
  useEffect(() => {
    startCloud(); tick(); const id = setInterval(tick, 30000); if (Platform.OS !== 'web') return () => clearInterval(id);
    document.documentElement.lang = 'pt-BR'; document.title = 'habit.exe'; const st = document.createElement('style'); st.textContent = `html,body{background:${theme.bg};overscroll-behavior:none}*{scrollbar-width:thin;scrollbar-color:${theme.line} transparent}:focus-visible{outline:2px solid ${theme.cyan}!important;outline-offset:-3px}input:focus{outline:2px solid ${theme.green}!important;outline-offset:-2px}@media(prefers-reduced-motion:reduce){*{transition-duration:0s!important;animation-duration:0s!important}}`; document.head.append(st);
    const vis = () => { if (!document.hidden) tick(); }; document.addEventListener('visibilitychange', vis); return () => { clearInterval(id); st.remove(); document.removeEventListener('visibilitychange', vis); };
  }, []);
  if (!ok && !err) return <View style={{ flex: 1, backgroundColor: theme.bg }} />;
  return <View style={{ flex: 1, backgroundColor: theme.bg, overflow: 'hidden' }}><Stage /><View pointerEvents="box-none" style={{ position: 'absolute', inset: 0 }}><Slot /></View><Toasts /></View>;
}
