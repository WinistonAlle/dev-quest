import { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { showAlert } from '@/lib/ui/dialogs';
import { router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { onboardingStore } from '@/lib/onboarding/store';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';
import { FadeIn } from '@/components/ui/FadeIn';
import { theme } from '@/lib/ui/theme';
import { useAuth } from '@/lib/auth/AuthContext';

const SUGGESTED_HABITS: Record<string, string[]> = {
  learn_coding:       ['Estudar 30 min', 'Fazer 1 exercicio de algoritmo', 'Ler documentacao'],
  be_productive:      ['Planejar o dia', 'Deep work 2h sem distracoes', 'Revisar tarefas do dia'],
  healthy_habits:     ['Exercitar 30 min', 'Beber 2L de agua', 'Dormir 8h'],
  work_life_balance:  ['Parar no horario', 'Fazer uma pausa longa', 'Tempo offline'],
  all:                ['Estudar 30 min', 'Exercitar 30 min', 'Planejar o dia'],
};

function getSuggestedHabits(goals: string[]): string[] {
  const firstGoal = goals[0] ?? 'all';
  return SUGGESTED_HABITS[firstGoal] ?? SUGGESTED_HABITS['all'];
}

export default function PlusScreen() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const data = onboardingStore.getData();
  const habits = getSuggestedHabits(data.goals);

  async function saveAndStart() {
    if (!user) return;
    setLoading(true);
    const { error } = await supabase
      .from('profiles')
      .update({
        onboarding_goals: data.goals,
        onboarding_dev_level: data.devLevel,
        onboarding_completed: true,
      })
      .eq('id', user.id);

    setLoading(false);
    if (error) {
      showAlert('Erro', 'Nao foi possivel salvar. Tente novamente.');
      return;
    }
    onboardingStore.reset();
    router.replace('/(app)/home');
  }

  return (
    <ScrollView
      style={{ flex: 1, paddingHorizontal: 24 }}
      contentContainerStyle={{ paddingVertical: 48 }}
    >
      <FadeIn>
      <Text style={{ fontFamily: theme.mono, color: theme.green, fontSize: 12, marginBottom: 10 }}>
        $ devquest init --step 4/4
      </Text>
      <PixelText size="sm" style={{ color: theme.ink, marginBottom: 24 }}>
        SUA MISSAO COMECA AQUI
      </PixelText>
      </FadeIn>

      <FadeIn delay={150}>
      <Text style={{ fontFamily: theme.mono, color: theme.muted, fontSize: 12, marginBottom: 12 }}>// habitos sugeridos</Text>
      <View style={{ gap: 8, marginBottom: 32 }}>
        {habits.map((habit, i) => (
          <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Text style={{ fontFamily: theme.mono, color: theme.green, fontSize: 13 }}>{'>'}</Text>
            <Text style={{ fontFamily: theme.mono, color: theme.ink, fontSize: 13 }}>{habit}</Text>
          </View>
        ))}
      </View>
      </FadeIn>

      <FadeIn delay={240}>
      <View
        style={{
          backgroundColor: theme.panel,
          borderWidth: 1,
          borderColor: theme.gold,
          padding: 16,
          marginBottom: 24,
          gap: 12,
        }}
      >
        <PixelText size="xs" style={{ color: theme.gold }}>* PLUS - FUNDADOR</PixelText>
        <Text style={{ fontFamily: theme.mono, color: theme.muted, fontSize: 12, lineHeight: 18 }}>
          Setup premium, badge exclusivo, personagem animado e muito mais.
        </Text>
        <Button
          label="DESBLOQUEAR TUDO"
          variant="gold"
          onPress={() => showAlert('Em breve!', 'O plano Plus estara disponivel em breve.')}
        />
      </View>
      </FadeIn>

      <FadeIn delay={320}>
      <Button
        label={loading ? 'SALVANDO...' : 'COMECAR GRATIS >'}
        onPress={saveAndStart}
        disabled={loading}
      />
      </FadeIn>
    </ScrollView>
  );
}
