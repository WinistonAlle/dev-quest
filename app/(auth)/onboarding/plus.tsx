import { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { showAlert } from '@/lib/ui/dialogs';
import { router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { onboardingStore } from '@/lib/onboarding/store';
import { suggestHabits } from '@/lib/onboarding/suggest';
import { answersToProfilePatch } from '@/lib/onboarding/answers';
import { TOTAL_STEPS } from '@/lib/onboarding/questions';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';
import { FadeIn } from '@/components/ui/FadeIn';
import { theme } from '@/lib/ui/theme';
import { useAuth } from '@/lib/auth/AuthContext';

export default function PlusScreen() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const answers = onboardingStore.get();
  const habits = suggestHabits(answers);

  async function saveAndStart() {
    if (!user) return;
    setLoading(true);

    const { error } = await supabase
      .from('profiles')
      .update({ ...answersToProfilePatch(answers, TOTAL_STEPS), onboarding_completed: true })
      .eq('id', user.id);

    if (error) {
      setLoading(false);
      showAlert('Erro', 'Nao foi possivel salvar. Tente novamente.');
      return;
    }

    // Os hábitos sugeridos passam a existir de verdade: chegar na home com a
    // lista já montada é o que transforma o questionário em personalização.
    // Uma falha aqui não bloqueia a entrada — o usuário cria os dele na mão.
    if (habits.length > 0) {
      await supabase.from('habits').insert(
        habits.map(h => ({
          user_id: user.id,
          name: h.name,
          frequency: h.frequency,
          difficulty: h.difficulty,
        })),
      );
    }

    setLoading(false);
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
        $ habit.exe init --done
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
            <Text style={{ fontFamily: theme.mono, color: theme.ink, fontSize: 13 }}>{habit.name}</Text>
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
