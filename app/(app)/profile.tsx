import { View, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { showConfirm } from '@/lib/ui/dialogs';
import { router } from 'expo-router';
import { useAuth } from '@/lib/auth/AuthContext';
import { useProfile } from '@/lib/hooks/useProfile';
import { useAchievements } from '@/lib/hooks/useAchievements';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { PixelText } from '@/components/ui/PixelText';
import { FadeIn } from '@/components/ui/FadeIn';
import { theme } from '@/lib/ui/theme';
import { supabase } from '@/lib/supabase';

const PLUS_BENEFITS = [
  'Itens exclusivos de setup e avatar',
  'Estatísticas detalhadas',
  'Temas exclusivos',
  'Badge especial no perfil',
  'Personagem animado',
];

export default function ProfileScreen() {
  const { user } = useAuth();
  const { profile, level, xpProgress, loading, refresh } = useProfile(user?.id);
  const { catalog, unlockedIds } = useAchievements(user?.id);

  function handleActivatePlus() {
    // Demo-only: in production replace with RevenueCat/Stripe
    showConfirm({
      title: 'Ativar Plus (Demo)',
      message: 'Isso ativa o plano Plus para fins de demonstração.',
      confirmLabel: 'Ativar',
      onConfirm: async () => {
        await supabase.from('profiles').update({ is_plus: true }).eq('id', user!.id);
        await refresh();
      },
    });
  }

  if (loading || !profile) {
    return (
      <View style={{ flex: 1, backgroundColor: 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={theme.green} />
      </View>
    );
  }

  const unlockedCount = unlockedIds.size;
  const totalAchievements = catalog.length;

  return (
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
      {/* Header */}
      <View style={{ paddingTop: 48, paddingHorizontal: 16, paddingBottom: 12, backgroundColor: 'rgba(16,22,46,0.72)', borderBottomWidth: 2, borderBottomColor: theme.line, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 4 }}>
          <PixelText size="xs" style={{ color: theme.muted }}>&lt;</PixelText>
        </TouchableOpacity>
        <PixelText size="sm" style={{ color: theme.gold, flex: 1 }}>PERFIL</PixelText>
        {profile.is_plus && (
          <View style={{ backgroundColor: '#7c3aed', borderWidth: 2, borderColor: '#c084fc', paddingHorizontal: 8, paddingVertical: 3 }}>
            <PixelText size="xs" style={{ color: '#c084fc' }}>PLUS</PixelText>
          </View>
        )}
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 32 }}>

        {/* Level + XP card */}
        <FadeIn style={{ backgroundColor: theme.panel, borderWidth: 1, borderColor: theme.line, padding: 16, gap: 12 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ backgroundColor: '#232742', borderWidth: 2, borderColor: '#ffd700', paddingHorizontal: 12, paddingVertical: 6 }}>
              <PixelText size="sm" style={{ color: '#ffd700' }}>LVL {level}</PixelText>
            </View>
            <PixelText size="xs" style={{ color: '#ffd700' }}>$ {profile.coins}</PixelText>
          </View>
          <ProgressBar current={xpProgress.current} max={xpProgress.required} label={`XP: ${xpProgress.current} / ${xpProgress.required}`} color={theme.green} />
        </FadeIn>

        {/* Streak stats */}
        <FadeIn delay={120} style={{ backgroundColor: theme.panel, borderWidth: 1, borderColor: theme.line, padding: 16, gap: 10 }}>
          <PixelText size="xs" style={{ color: '#888888', marginBottom: 4 }}>STREAKS</PixelText>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <PixelText size="xs" style={{ color: '#e0e0e0' }}>Streak atual</PixelText>
            <PixelText size="xs" style={{ color: profile.streak_days > 0 ? '#e94560' : '#888888' }}>{profile.streak_days} dias</PixelText>
          </View>
          {profile.is_plus ? (
            <>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <PixelText size="xs" style={{ color: '#e0e0e0' }}>Membro desde</PixelText>
                <PixelText size="xs" style={{ color: '#888888' }}>{new Date(profile.created_at).toLocaleDateString('pt-BR')}</PixelText>
              </View>
            </>
          ) : (
            <View style={{ borderWidth: 1, borderColor: '#7c3aed', padding: 8, marginTop: 4 }}>
              <PixelText size="xs" style={{ color: '#7c3aed', textAlign: 'center' }}>Estatísticas detalhadas disponíveis no Plus</PixelText>
            </View>
          )}
        </FadeIn>

        {/* Achievements summary */}
        <FadeIn delay={200} style={{ backgroundColor: theme.panel, borderWidth: 1, borderColor: theme.line, padding: 16, gap: 8 }}>
          <PixelText size="xs" style={{ color: theme.muted, marginBottom: 4 }}>CONQUISTAS</PixelText>
          <ProgressBar current={unlockedCount} max={totalAchievements} label={`${unlockedCount} / ${totalAchievements} desbloqueadas`} color={theme.gold} />
        </FadeIn>

        {/* Plus upgrade section */}
        {!profile.is_plus && (
          <View style={{ backgroundColor: '#10162e', borderWidth: 2, borderColor: '#7c3aed', padding: 16, gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <PixelText size="xs" style={{ color: '#c084fc' }}>DEV QUEST</PixelText>
              <View style={{ backgroundColor: '#7c3aed', paddingHorizontal: 6, paddingVertical: 2 }}>
                <PixelText size="xs" style={{ color: '#ffffff' }}>PLUS</PixelText>
              </View>
            </View>

            {PLUS_BENEFITS.map(benefit => (
              <View key={benefit} style={{ flexDirection: 'row', gap: 8 }}>
                <PixelText size="xs" style={{ color: '#00ff88' }}>+</PixelText>
                <PixelText size="xs" style={{ color: '#e0e0e0', flex: 1, lineHeight: 16 }}>{benefit}</PixelText>
              </View>
            ))}

            <View style={{ gap: 8, marginTop: 4 }}>
              <TouchableOpacity
                onPress={handleActivatePlus}
                style={{ backgroundColor: '#7c3aed', padding: 14, alignItems: 'center', borderWidth: 2, borderColor: '#c084fc' }}
              >
                <PixelText size="xs" style={{ color: '#ffffff' }}>ASSINAR PLUS</PixelText>
              </TouchableOpacity>
              <View style={{ alignItems: 'center' }}>
                <PixelText size="xs" style={{ color: '#666666' }}>ou Lifetime Deal — pagamento único</PixelText>
              </View>
            </View>
          </View>
        )}

        {profile.is_plus && (
          <View style={{ backgroundColor: '#10162e', borderWidth: 2, borderColor: '#7c3aed', padding: 16, alignItems: 'center', gap: 8 }}>
            <PixelText size="xs" style={{ color: '#c084fc' }}>MEMBRO PLUS ATIVO</PixelText>
            <PixelText size="xs" style={{ color: '#666666', textAlign: 'center', lineHeight: 16 }}>Todos os itens e recursos exclusivos estão disponíveis.</PixelText>
          </View>
        )}

      </ScrollView>
    </View>
  );
}
