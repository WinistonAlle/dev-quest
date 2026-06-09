import { useState } from 'react';
import { View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useAuth } from '@/lib/auth/AuthContext';
import { useHabits } from '@/lib/hooks/useHabits';
import { HabitCard } from '@/components/habits/HabitCard';
import { CreateHabitModal } from '@/components/habits/CreateHabitModal';
import { RewardToast } from '@/components/game/RewardToast';
import { PixelText } from '@/components/ui/PixelText';
import type { RewardResult } from '@/lib/game/types';

export default function HabitsScreen() {
  const { user } = useAuth();
  const { habits, completedTodayIds, loading, complete, create, remove } = useHabits(user?.id);
  const [modalVisible, setModalVisible] = useState(false);
  const [lastReward, setLastReward] = useState<RewardResult | null>(null);

  async function handleComplete(habit: typeof habits[0]) {
    const result = await complete(habit);
    if (result.alreadyDoneToday) {
      Alert.alert('Ja feito!', 'Voce ja completou esse habito hoje.');
      return;
    }
    setLastReward(result.reward);
    if (result.newAchievements.length > 0) {
      const names = result.newAchievements.map(a => a.name).join(', ');
      Alert.alert('Conquista desbloqueada!', names);
    }
  }

  async function handleDelete(habitId: string) {
    Alert.alert('Remover habito?', 'Isso vai arquivar o habito.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: () => remove(habitId) },
    ]);
  }

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: '#1a1a2e', alignItems: 'center', justifyContent: 'center' }}>
        <PixelText size="xs" style={{ color: '#ffd700' }}>CARREGANDO...</PixelText>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#1a1a2e' }}>
      <RewardToast reward={lastReward} onDismiss={() => setLastReward(null)} />

      <View style={{ paddingHorizontal: 16, paddingTop: 48, paddingBottom: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <PixelText size="sm" style={{ color: '#ffd700' }}>HABITOS</PixelText>
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={{ backgroundColor: '#0f3460', borderWidth: 2, borderColor: '#ffd700', paddingHorizontal: 12, paddingVertical: 8 }}
        >
          <PixelText size="xs" style={{ color: '#ffd700' }}>+ NOVO</PixelText>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1, paddingHorizontal: 16 }} contentContainerStyle={{ paddingBottom: 24 }}>
        {habits.length === 0 ? (
          <View style={{ alignItems: 'center', paddingTop: 48 }}>
            <PixelText size="xs" style={{ color: '#888888', textAlign: 'center', lineHeight: 20 }}>
              NENHUM HABITO AINDA.{'\n'}CRIE UM PARA COMECAR!
            </PixelText>
          </View>
        ) : (
          habits.map(habit => (
            <HabitCard
              key={habit.id}
              habit={habit}
              isCompletedToday={completedTodayIds.has(habit.id)}
              onComplete={() => handleComplete(habit)}
              onDelete={() => handleDelete(habit.id)}
            />
          ))
        )}
      </ScrollView>

      <CreateHabitModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onCreate={create}
      />
    </View>
  );
}
