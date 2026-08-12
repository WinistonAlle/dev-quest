import { View } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';
import { MonoText } from '@/components/ui/MonoText';
import { FadeIn } from '@/components/ui/FadeIn';
import { SceneRenderer } from '@/components/scene/SceneRenderer';
import { theme } from '@/lib/ui/theme';
import type { Slot } from '@/lib/game/types';

// Mostra a cena de verdade, não um retângulo escrito [PIXEL ART].
// É a melhor prova visual que o produto tem: o diorama é o que separa isto de
// mais um checklist. Mapa vazio = setup inicial, sem nada equipado.

const NOTHING_EQUIPPED = new Map<Slot, string>();

export default function PreviewScreen() {
  return (
    <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: 'center', alignItems: 'center', gap: 28, paddingVertical: 48 }}>
      <FadeIn style={{ alignItems: 'center', gap: 12 }}>
        <MonoText size="xs" tone="green">$ habit.exe render --scene</MonoText>
        <PixelText size="sm" style={{ color: theme.ink, textAlign: 'center' }}>
          SEU SETUP INICIAL
        </PixelText>
      </FadeIn>

      <FadeIn delay={150}>
        <SceneRenderer equippedMap={NOTHING_EQUIPPED} size="md" />
      </FadeIn>

      <MonoText size="sm" tone="muted" style={{ textAlign: 'center' }}>
        É aqui que você começa.{'\n'}Cada hábito concluído muda alguma coisa nessa tela.
      </MonoText>

      <FadeIn delay={280}>
        <Button
          label="VER MINHA MISSAO >"
          onPress={() => router.push('/(auth)/onboarding/plus')}
          variant="gold"
        />
      </FadeIn>
    </View>
  );
}
