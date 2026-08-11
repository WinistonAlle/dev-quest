import { View, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { showConfirm } from '@/lib/ui/dialogs';
import { router } from 'expo-router';
import { useAuth } from '@/lib/auth/AuthContext';
import { useProfile } from '@/lib/hooks/useProfile';
import { useAchievements } from '@/lib/hooks/useAchievements';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { PixelText } from '@/components/ui/PixelText';
import { MonoText } from '@/components/ui/MonoText';
import { Column, SectionTitle } from '@/components/ui/Screen';
import { useLayout } from '@/lib/ui/layout';
import { FadeIn } from '@/components/ui/FadeIn';
import { theme } from '@/lib/ui/theme';
import { supabase } from '@/lib/supabase';
import { useScreenFocused } from '@/lib/ui/useScreenFocused';

const PLUS_BENEFITS = [
  'Itens exclusivos de setup e avatar',
  'Estatísticas detalhadas',
  'Temas exclusivos',
  'Badge especial no perfil',
  'Personagem animado',
];

const PLUS = '#7c3aed';
const PLUS_INK = '#c084fc';

export default function ProfileScreen() {
  const focused = useScreenFocused();
  const { topInset, tabBarHeight } = useLayout();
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

if (!focused) return null;

    if (loading || !profile) {
    return (
      <View style={{ flex: 1, backgroundColor: 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={theme.green} />
      </View>
    );
  }

  const unlockedCount = unlockedIds.size;
  const totalAchievements = catalog.length;

  const card = { backgroundColor: theme.card, borderWidth: 1, borderColor: theme.line, borderRadius: 10, padding: 20, gap: 14 } as const;

  return (
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
      <View style={{ paddingTop: topInset, paddingBottom: 14, backgroundColor: theme.headerBg, borderBottomWidth: 1, borderBottomColor: theme.line }}>
        <Column>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <Pressable onPress={() => router.back()} hitSlop={10}>
              {({ pressed }) => <MonoText size="sm" tone={pressed ? 'ink' : 'muted'}>← voltar</MonoText>}
            </Pressable>
            <PixelText size="sm" style={{ color: theme.ink, flex: 1, textAlign: 'center' }}>PERFIL</PixelText>
            <View style={{ minWidth: 64, alignItems: 'flex-end' }}>
              {profile.is_plus && (
                <View style={{ backgroundColor: PLUS, borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4 }}>
                  <MonoText size="xs" style={{ color: '#ffffff' }}>PLUS</MonoText>
                </View>
              )}
            </View>
          </View>
        </Column>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingTop: 24, paddingBottom: tabBarHeight + 32 }}>
        <Column style={{ gap: 16 }}>

          <FadeIn style={card}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View style={{ backgroundColor: theme.chip, borderWidth: 1, borderColor: theme.gold, borderRadius: 6, paddingHorizontal: 12, paddingVertical: 7 }}>
                <PixelText size="sm" style={{ color: theme.gold }}>LVL {level}</PixelText>
              </View>
              <View style={{ alignItems: 'flex-end', gap: 2 }}>
                <MonoText size="md" tone="gold">{profile.coins}</MonoText>
                <MonoText size="xs" tone="faint" style={{ letterSpacing: 1 }}>MOEDAS</MonoText>
              </View>
            </View>
            <ProgressBar current={xpProgress.current} max={xpProgress.required} label={`XP ${xpProgress.current} / ${xpProgress.required}`} color={theme.green} />
          </FadeIn>

          <FadeIn delay={120} style={card}>
            <SectionTitle>streaks</SectionTitle>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <MonoText size="sm" tone="muted">streak atual</MonoText>
              <MonoText size="sm" tone={profile.streak_days > 0 ? 'red' : 'faint'}>{profile.streak_days} dias</MonoText>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <MonoText size="sm" tone="muted">membro desde</MonoText>
              <MonoText size="sm" tone="faint">{new Date(profile.created_at).toLocaleDateString('pt-BR')}</MonoText>
            </View>
            {!profile.is_plus && (
              <View style={{ borderWidth: 1, borderColor: PLUS, borderRadius: 8, padding: 12, marginTop: 4 }}>
                <MonoText size="xs" style={{ color: PLUS_INK, textAlign: 'center' }}>
                  estatísticas detalhadas no Plus
                </MonoText>
              </View>
            )}
          </FadeIn>

          <FadeIn delay={200} style={card}>
            <SectionTitle>conquistas</SectionTitle>
            <ProgressBar current={unlockedCount} max={totalAchievements || 1} label={`${unlockedCount} de ${totalAchievements} desbloqueadas`} color={theme.gold} />
          </FadeIn>

          {!profile.is_plus && (
            <View style={{ ...card, borderColor: PLUS }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <PixelText size="xs" style={{ color: PLUS_INK }}>habit.exe</PixelText>
                <View style={{ backgroundColor: PLUS, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3 }}>
                  <MonoText size="xs" style={{ color: '#ffffff' }}>PLUS</MonoText>
                </View>
              </View>

              {PLUS_BENEFITS.map(benefit => (
                <View key={benefit} style={{ flexDirection: 'row', gap: 10 }}>
                  <MonoText size="sm" tone="green">+</MonoText>
                  <MonoText size="sm" tone="muted" style={{ flex: 1 }}>{benefit}</MonoText>
                </View>
              ))}

              <Pressable
                onPress={handleActivatePlus}
                style={({ pressed }) => ({
                  backgroundColor: pressed ? PLUS_INK : PLUS,
                  paddingVertical: 14, alignItems: 'center', borderRadius: 8, marginTop: 4,
                })}
              >
                <MonoText size="sm" style={{ color: '#ffffff' }}>assinar plus</MonoText>
              </Pressable>
              <MonoText size="xs" tone="faint" style={{ textAlign: 'center' }}>
                ou Lifetime Deal — pagamento único
              </MonoText>
            </View>
          )}

          {profile.is_plus && (
            <View style={{ ...card, borderColor: PLUS, alignItems: 'center' }}>
              <MonoText size="sm" style={{ color: PLUS_INK }}>membro plus ativo</MonoText>
              <MonoText size="xs" tone="faint" style={{ textAlign: 'center' }}>
                todos os itens e recursos exclusivos estão disponíveis
              </MonoText>
            </View>
          )}

        </Column>
      </ScrollView>
    </View>
  );
}
