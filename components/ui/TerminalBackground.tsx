import { View } from 'react-native';
import { theme } from '@/lib/ui/theme';

// Fallback nativo do fundo (iOS/Android): superfície escura + glows suaves.
// A versão animada (canvas) vive em TerminalBackground.web.tsx.
export function TerminalBackground() {
  return (
    <View style={{ position: 'absolute', inset: 0, backgroundColor: theme.bg }} pointerEvents="none">
      <View
        style={{
          position: 'absolute', top: -120, right: -100, width: 360, height: 360,
          borderRadius: 180, backgroundColor: 'rgba(0,255,136,0.05)',
        }}
      />
      <View
        style={{
          position: 'absolute', bottom: -120, left: -110, width: 320, height: 320,
          borderRadius: 160, backgroundColor: 'rgba(0,229,255,0.04)',
        }}
      />
    </View>
  );
}
