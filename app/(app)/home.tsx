import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/lib/auth/AuthContext';
import { showAlert, showConfirm } from '@/lib/ui/dialogs';
import { useProfile } from '@/lib/hooks/useProfile';
import { useHabits } from '@/lib/hooks/useHabits';
import { useEquipped } from '@/lib/hooks/useEquipped';
import { StatsBar } from '@/components/game/StatsBar';
import { SceneRenderer } from '@/components/scene/SceneRenderer';
import { RewardToast } from '@/components/game/RewardToast';
import { PixelText } from '@/components/ui/PixelText';
import { FadeIn } from '@/components/ui/FadeIn';
import { theme } from '@/lib/ui/theme';
import type { RewardResult } from '@/lib/game/types';

export default function HomeScreen() {
  const { user, signOut } = useAuth();
  const { profile, level, xpProgress, loading: profileLoading } = useProfile(user?.id);
  const { habits, completedTodayIds, complete } = useHabits(user?.id);
  const { equippedMap } = useEquipped(user?.id);
  const [lastReward, setLastReward] = useState<RewardResult | null>(null);

  const todayHabits = habits.slice(0, 3);

  async function handleComplete(habit: typeof habits[0]) {
    try {
      const result = await complete(habit);
      if (result.alreadyDoneToday) return;
      setLastReward(result.reward);
    } catch {
      showAlert('Erro', 'Nao foi possivel completar o habito. Tente novamente.');
    }
  }

  function handleSignOut() {
    showConfirm({ title: 'Sair?', confirmLabel: 'Sair', destructive: true, onConfirm: signOut });
  }

  return (
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
      <RewardToast reward={lastReward} onDismiss={() => setLastReward(null)} />

      {/* Header */}
      <View style={{ paddingTop: 48, paddingHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <PixelText size="xs">
          <Text style={{ color: theme.ink }}>habit</Text>
          <Text style={{ color: theme.green }}>.exe</Text>
        </PixelText>
        <View style={{ flexDirection: 'row', gap: 4 }}>
          <TouchableOpacity onPress={() => router.push('/(app)/profile')} style={{ padding: 8 }}>
            <PixelText size="xs" style={{ color: '#888888' }}>PERFIL</PixelText>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleSignOut} style={{ padding: 8 }}>
            <PixelText size="xs" style={{ color: '#666666' }}>SAIR</PixelText>
          </TouchableOpacity>
        </View>
      </View>

      {/* Stats */}
      {!profileLoading && profile && (
        <StatsBar
          level={level}
          xpCurrent={xpProgress.current}
          xpRequired={xpProgress.required}
          coins={profile.coins}
          streak={profile.streak_days}
        />
      )}

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 32 }}>
        {/* Avatar section */}
        <FadeIn style={{ alignItems: 'center', paddingVertical: 24 }}>
          <SceneRenderer equippedMap={equippedMap} size="md" />
          <PixelText size="xs" style={{ color: theme.faint, marginTop: 12 }}>SEU DEV SETUP</PixelText>
        </FadeIn>

        {/* Today's habits preview */}
        <FadeIn delay={150} style={{ paddingHorizontal: 16 }}>
          <PixelText size="xs" style={{ color: '#888888', marginBottom: 12 }}>HABITOS DE HOJE</PixelText>

          {todayHabits.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 16 }}>
              <PixelText size="xs" style={{ color: '#444444' }}>NENHUM HABITO HOJE</PixelText>
            </View>
          ) : (
            todayHabits.map(habit => {
              const done = completedTodayIds.has(habit.id);
              return (
                <View
                  key={habit.id}
                  style={{
                    backgroundColor: '#10162e',
                    borderWidth: 2,
                    borderColor: done ? '#00ff88' : '#232742',
                    padding: 10,
                    marginBottom: 6,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => handleComplete(habit)}
                    disabled={done}
                    style={{
                      width: 24,
                      height: 24,
                      borderWidth: 2,
                      borderColor: done ? '#00ff88' : '#e0e0e0',
                      backgroundColor: done ? '#00ff88' : 'transparent',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {done && <PixelText size="xs" style={{ color: '#0d0e16' }}>v</PixelText>}
                  </TouchableOpacity>
                  <PixelText size="xs" style={{ color: done ? '#888888' : '#e0e0e0', flex: 1 }}>
                    {habit.name}
                  </PixelText>
                  <PixelText size="xs" style={{ color: '#ffd700' }}>
                    {habit.current_streak}d
                  </PixelText>
                </View>
              );
            })
          )}

          <TouchableOpacity
            onPress={() => router.push('/(app)/habits')}
            style={{ marginTop: 8, alignItems: 'center', padding: 12 }}
          >
            <PixelText size="xs" style={{ color: theme.muted }}>VER TODOS OS HABITOS &gt;</PixelText>
          </TouchableOpacity>
        </FadeIn>
      </ScrollView>
    </View>
  );
}
