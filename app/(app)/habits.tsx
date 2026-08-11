import { useState } from 'react';
import { View, Pressable } from 'react-native';
import { useAuth } from '@/lib/auth/AuthContext';
import { showAlert, showConfirm } from '@/lib/ui/dialogs';
import { useHabits } from '@/lib/hooks/useHabits';
import { HabitCard } from '@/components/habits/HabitCard';
import { CreateHabitModal } from '@/components/habits/CreateHabitModal';
import { RewardToast } from '@/components/game/RewardToast';
import { MonoText } from '@/components/ui/MonoText';
import { Screen, EmptyState } from '@/components/ui/Screen';
import { FadeIn } from '@/components/ui/FadeIn';
import { theme } from '@/lib/ui/theme';
import type { RewardResult } from '@/lib/game/types';
import { useScreenFocused } from '@/lib/ui/useScreenFocused';

export default function HabitsScreen() {
  const focused = useScreenFocused();
  const { user } = useAuth();
  const { habits, completedTodayIds, loading, complete, create, remove } = useHabits(user?.id);
  const [modalVisible, setModalVisible] = useState(false);
  const [lastReward, setLastReward] = useState<RewardResult | null>(null);

  async function handleComplete(habit: typeof habits[0]) {
    try {
      const result = await complete(habit);
      if (result.alreadyDoneToday) {
        showAlert('Ja feito!', 'Voce ja completou esse habito hoje.');
        return;
      }
      setLastReward(result.reward);
      if (result.newAchievements.length > 0) {
        const names = result.newAchievements.map(a => a.name).join(', ');
        showAlert('Conquista desbloqueada!', names);
      }
    } catch {
      showAlert('Erro', 'Nao foi possivel completar o habito. Tente novamente.');
    }
  }

  function handleDelete(habitId: string) {
    showConfirm({
      title: 'Remover habito?',
      message: 'Isso vai arquivar o habito.',
      confirmLabel: 'Remover',
      destructive: true,
      onConfirm: () => remove(habitId),
    });
  }

if (!focused) return null;

    if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        <MonoText size="sm" tone="green">carregando…</MonoText>
      </View>
    );
  }

  const done = habits.filter(h => completedTodayIds.has(h.id)).length;

  return (
    <>
      <RewardToast reward={lastReward} onDismiss={() => setLastReward(null)} />

      <Screen
        title="HÁBITOS"
        meta={
          <Pressable onPress={() => setModalVisible(true)}>
            {({ pressed }) => (
              <View style={{
                backgroundColor: pressed ? theme.gold : 'transparent',
                borderWidth: 1, borderColor: theme.gold, borderRadius: 6,
                paddingHorizontal: 14, paddingVertical: 8,
              }}>
                <MonoText size="xs" style={{ color: pressed ? theme.onAccent : theme.gold }}>+ novo hábito</MonoText>
              </View>
            )}
          </Pressable>
        }
      >
        {habits.length > 0 && (
          <MonoText size="xs" tone="faint" style={{ marginBottom: 16 }}>
            {done} de {habits.length} concluídos hoje
          </MonoText>
        )}

        {habits.length === 0 ? (
          <EmptyState title="nenhum hábito ainda" hint="hábitos se repetem todo dia e alimentam seu streak" />
        ) : (
          <FadeIn>
            {habits.map(habit => (
              <HabitCard
                key={habit.id}
                habit={habit}
                isCompletedToday={completedTodayIds.has(habit.id)}
                onComplete={() => handleComplete(habit)}
                onDelete={() => handleDelete(habit.id)}
              />
            ))}
          </FadeIn>
        )}
      </Screen>

      <CreateHabitModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onCreate={create}
      />
    </>
  );
}
