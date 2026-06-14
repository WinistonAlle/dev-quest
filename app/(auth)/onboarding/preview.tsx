import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';
import { FadeIn } from '@/components/ui/FadeIn';
import { theme } from '@/lib/ui/theme';

export default function PreviewScreen() {
  return (
    <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: 'center', alignItems: 'center', gap: 32, paddingVertical: 48 }}>
      <FadeIn style={{ alignItems: 'center', gap: 12 }}>
        <Text style={{ fontFamily: theme.mono, color: theme.green, fontSize: 12 }}>$ devquest init --step 3/4</Text>
        <PixelText size="sm" style={{ color: theme.ink, textAlign: 'center' }}>
          SEU SETUP INICIAL
        </PixelText>
      </FadeIn>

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

      <Text style={{ fontFamily: theme.mono, color: theme.muted, fontSize: 13, textAlign: 'center', lineHeight: 22 }}>
        É aqui que você começa.{'\n'}Vai depender de você{'\n'}até onde chega.
      </Text>

      <FadeIn delay={180}>
      <Button
        label="VER MINHA MISSAO >"
        onPress={() => router.push('/(auth)/onboarding/plus')}
        variant="gold"
      />
      </FadeIn>
    </View>
  );
}
