import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';
import { FadeIn } from '@/components/ui/FadeIn';
import { onboardingStore } from '@/lib/onboarding/store';
import { theme } from '@/lib/ui/theme';

const GOALS = [
  { key: 'learn_coding', label: 'Aprender programacao' },
  { key: 'be_productive', label: 'Ser mais produtivo' },
  { key: 'healthy_habits', label: 'Habitos saudaveis' },
  { key: 'work_life_balance', label: 'Equilibrio trabalho/vida' },
  { key: 'all', label: 'Tudo acima' },
];

export default function GoalsScreen() {
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(key: string) {
    if (key === 'all') {
      setSelected(['all']);
      return;
    }
    setSelected(prev =>
      prev.includes(key)
        ? prev.filter(k => k !== key)
        : [...prev.filter(k => k !== 'all'), key]
    );
  }

  function handleNext() {
    if (selected.length === 0) return;
    onboardingStore.setGoals(selected);
    router.push('/(auth)/onboarding/level');
  }

  return (
    <ScrollView
      style={{ flex: 1, paddingHorizontal: 24 }}
      contentContainerStyle={{ paddingVertical: 48 }}
    >
      <FadeIn>
      <Text style={{ fontFamily: theme.mono, color: theme.green, fontSize: 12, marginBottom: 10 }}>
        $ devquest init --step 1/4
      </Text>
      <PixelText size="md" style={{ color: theme.ink, marginBottom: 32 }}>
        O QUE VOCE QUER MELHORAR?
      </PixelText>
      </FadeIn>

      <FadeIn delay={150}>
      <View style={{ gap: 12, marginBottom: 32 }}>
        {GOALS.map(goal => (
          <TouchableOpacity
            key={goal.key}
            onPress={() => toggle(goal.key)}
            style={{
              paddingHorizontal: 16,
              paddingVertical: 16,
              borderWidth: 1,
              borderColor: selected.includes(goal.key) ? '#00ff88' : '#232742',
              backgroundColor: selected.includes(goal.key) ? '#0c2418' : '#10162e',
            }}
          >
            <PixelText size="xs" style={{ color: selected.includes(goal.key) ? '#00ff88' : '#e0e0e0' }}>
              {selected.includes(goal.key) ? '> ' : '  '}{goal.label}
            </PixelText>
          </TouchableOpacity>
        ))}
      </View>
      </FadeIn>

      <FadeIn delay={280}>
      <Button
        label="PROXIMO >"
        onPress={handleNext}
        disabled={selected.length === 0}
        variant="gold"
      />
      </FadeIn>
    </ScrollView>
  );
}
