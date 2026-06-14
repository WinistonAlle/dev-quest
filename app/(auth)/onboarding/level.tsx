import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';
import { FadeIn } from '@/components/ui/FadeIn';
import { onboardingStore } from '@/lib/onboarding/store';
import { theme } from '@/lib/ui/theme';
import type { DevLevel } from '@/lib/game/types';

const LEVELS: { key: DevLevel; label: string; description: string }[] = [
  { key: 'junior',     label: 'JUNIOR',       description: 'Comecando a carreira' },
  { key: 'mid_senior', label: 'MID / SENIOR',  description: 'Querendo evoluir' },
  { key: 'freelancer', label: 'FREELANCER',    description: 'Por conta propria' },
  { key: 'student',    label: 'ESTUDANTE',     description: 'Aprendendo ainda' },
];

export default function LevelScreen() {
  const [selected, setSelected] = useState<DevLevel | null>(null);

  function handleNext() {
    if (!selected) return;
    onboardingStore.setDevLevel(selected);
    router.push('/(auth)/onboarding/preview');
  }

  return (
    <ScrollView
      style={{ flex: 1, paddingHorizontal: 24 }}
      contentContainerStyle={{ paddingVertical: 48 }}
    >
      <FadeIn>
      <Text style={{ fontFamily: theme.mono, color: theme.green, fontSize: 12, marginBottom: 10 }}>
        $ devquest init --step 2/4
      </Text>
      <PixelText size="md" style={{ color: theme.ink, marginBottom: 32 }}>
        COMO VOCE SE DESCREVE?
      </PixelText>
      </FadeIn>

      <FadeIn delay={150}>
      <View style={{ gap: 12, marginBottom: 32 }}>
        {LEVELS.map(level => (
          <TouchableOpacity
            key={level.key}
            onPress={() => setSelected(level.key)}
            style={{
              paddingHorizontal: 16,
              paddingVertical: 16,
              borderWidth: 1,
              borderColor: selected === level.key ? '#00ff88' : '#232742',
              backgroundColor: selected === level.key ? '#0c2418' : '#10162e',
            }}
          >
            <PixelText size="xs" style={{ color: selected === level.key ? '#00ff88' : '#e0e0e0' }}>
              {selected === level.key ? '> ' : '  '}{level.label}
            </PixelText>
            <Text style={{ fontFamily: theme.mono, color: theme.muted, fontSize: 12, marginTop: 6 }}>
              {level.description}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      </FadeIn>

      <FadeIn delay={280}>
      <Button
        label="PROXIMO >"
        onPress={handleNext}
        disabled={!selected}
        variant="gold"
      />
      </FadeIn>
    </ScrollView>
  );
}
