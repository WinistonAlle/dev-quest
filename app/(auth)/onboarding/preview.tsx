import { View } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';

export default function PreviewScreen() {
  return (
    <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: 'center', alignItems: 'center', gap: 32, paddingVertical: 48 }}>
      <PixelText size="xs" style={{ color: '#888888' }}>PASSO 3 DE 4</PixelText>

      <PixelText size="sm" style={{ color: '#ffd700', textAlign: 'center' }}>
        SEU SETUP INICIAL
      </PixelText>

      <View
        style={{
          width: 256,
          height: 192,
          backgroundColor: '#10162e',
          borderWidth: 1,
          borderColor: '#232742',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <PixelText size="xs" style={{ color: '#666666', textAlign: 'center', lineHeight: 20 }}>
          [PIXEL ART]{'\n'}SETUP BASICO
        </PixelText>
      </View>

      <PixelText size="xs" style={{ color: '#888888', textAlign: 'center', lineHeight: 20 }}>
        E aqui que voce comeca.{'\n'}Vai depender de voce{'\n'}ate onde chega.
      </PixelText>

      <Button
        label="VER MINHA MISSAO >"
        onPress={() => router.push('/(auth)/onboarding/plus')}
        variant="gold"
      />
    </View>
  );
}
