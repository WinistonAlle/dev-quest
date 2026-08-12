import { View, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { FadeIn } from '@/components/ui/FadeIn';
import { MonoText } from '@/components/ui/MonoText';
import { PixelText } from '@/components/ui/PixelText';
import { onboardingStore } from '@/lib/onboarding/store';
import { buildDiagnosis } from '@/lib/onboarding/diagnosis';
import { theme } from '@/lib/ui/theme';
import { useLayout } from '@/lib/ui/layout';

// O retorno do questionário. Cada linha sai de uma resposta da pessoa — é o
// que separa isto de um texto genérico que serviria para qualquer usuário.

export default function DiagnosisScreen() {
  const { gutter, maxWidth } = useLayout();
  const diagnosis = buildDiagnosis(onboardingStore.get());

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingVertical: 48, paddingHorizontal: gutter }}>
      <View style={{ width: '100%', maxWidth, alignSelf: 'center' }}>
        <FadeIn>
          <MonoText size="xs" tone="green" style={{ marginBottom: 24 }}>
            $ habit.exe analyze --profile
          </MonoText>
        </FadeIn>

        <FadeIn delay={200}>
          <View style={{ gap: 8, marginBottom: 28 }}>
            {diagnosis.lines.map(line => (
              <View key={line.label} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                <MonoText size="sm" tone="muted">{'>'} {line.label}</MonoText>
                <MonoText size="sm" tone="ink">{line.value}</MonoText>
              </View>
            ))}
          </View>
        </FadeIn>

        <FadeIn delay={420}>
          <View
            style={{
              borderLeftWidth: 2,
              borderLeftColor: theme.green,
              paddingLeft: 14,
              marginBottom: 28,
              gap: 4,
            }}
          >
            <MonoText size="xs" tone="green" style={{ marginBottom: 6 }}>{'>'} diagnostico:</MonoText>
            {diagnosis.verdict.map((line, i) => (
              <MonoText key={i} size="sm" tone="ink">{line}</MonoText>
            ))}
          </View>
        </FadeIn>

        <FadeIn delay={640}>
          <View style={{ marginBottom: 32 }}>
            <MonoText size="xs" tone="muted" style={{ marginBottom: 6 }}>{'>'} plano gerado:</MonoText>
            <PixelText size="sm" style={{ color: theme.gold }}>{diagnosis.planSummary}</PixelText>
          </View>

          <Button
            label="VER MEU SETUP >"
            variant="gold"
            onPress={() => router.push('/(auth)/onboarding/preview')}
          />
        </FadeIn>
      </View>
    </ScrollView>
  );
}
