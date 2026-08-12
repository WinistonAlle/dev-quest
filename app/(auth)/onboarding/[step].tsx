import { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { router, useLocalSearchParams, Redirect } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { FadeIn } from '@/components/ui/FadeIn';
import { ChoiceList } from '@/components/onboarding/ChoiceList';
import { StepHeader } from '@/components/onboarding/StepHeader';
import { onboardingStore } from '@/lib/onboarding/store';
import { questionAt, TOTAL_STEPS } from '@/lib/onboarding/questions';
import { selectOption, isAnswered, answersToProfilePatch, type Answers } from '@/lib/onboarding/answers';
import { useAuth } from '@/lib/auth/AuthContext';
import { supabase } from '@/lib/supabase';
import { useLayout } from '@/lib/ui/layout';

// Uma tela para as oito perguntas. O conteúdo vem de QUESTIONS.
//
// Cada resposta é gravada no ato, junto do passo alcançado: sem isso, um
// refresh no meio do funil perde o lead e não deixa rastro de onde ele parou.
// A gravação é deliberadamente "dispare e siga" — o avanço da tela não espera
// a rede, porque travar o funil por causa de latência custa mais do que uma
// resposta perdida em falha de conexão (o passo seguinte regrava tudo).

export default function StepScreen() {
  const params = useLocalSearchParams<{ step: string }>();
  const step = Number(params.step);
  const question = questionAt(step);

  const { user } = useAuth();
  const { gutter, maxWidth } = useLayout();
  const [answers, setAnswers] = useState<Answers>(onboardingStore.get());

  if (!question) return <Redirect href="/(auth)/onboarding/1" />;

  const raw = answers[question.id];
  const selected = Array.isArray(raw) ? raw : raw === null ? [] : [raw];

  function persist(nextAnswers: Answers) {
    if (!user) return;
    void supabase
      .from('profiles')
      .update(answersToProfilePatch(nextAnswers, step))
      .eq('id', user.id);
  }

  function advance(nextAnswers: Answers) {
    onboardingStore.set(nextAnswers);
    onboardingStore.setStep(step);
    persist(nextAnswers);
    if (step >= TOTAL_STEPS) {
      router.push('/(auth)/onboarding/diagnosis');
    } else {
      router.push(`/(auth)/onboarding/${step + 1}`);
    }
  }

  function handleSelect(key: string) {
    const next = selectOption(answers, question!, key);
    setAnswers(next);
    onboardingStore.set(next);

    // Escolha única avança sozinha: são 8 perguntas, e economizar um toque em
    // cada uma é a diferença entre terminar o funil e desistir no meio.
    // O atraso deixa a seleção visível antes da transição.
    if (question!.type === 'single') {
      setTimeout(() => advance(next), 180);
    }
  }

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingVertical: 48, paddingHorizontal: gutter }}
    >
      <View style={{ width: '100%', maxWidth, alignSelf: 'center' }}>
        <FadeIn key={step}>
          <StepHeader step={step} total={TOTAL_STEPS} prompt={question.prompt} />

          <ChoiceList
            options={question.options}
            selected={selected}
            onSelect={handleSelect}
          />

          {question.type === 'multi' ? (
            <Button
              label="PROXIMO >"
              variant="gold"
              disabled={!isAnswered(answers, question)}
              onPress={() => advance(answers)}
              style={{ marginTop: 32 }}
            />
          ) : null}
        </FadeIn>
      </View>
    </ScrollView>
  );
}
