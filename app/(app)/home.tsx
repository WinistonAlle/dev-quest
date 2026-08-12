import { useEffect, useState } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/lib/auth/AuthContext';
import { supabase } from '@/lib/supabase';
import { ArrangeMode } from '@/components/scene/ArrangeMode';
import { parseUserLayout, type UserLayout } from '@/lib/game/userLayout';
import { showAlert, showConfirm } from '@/lib/ui/dialogs';
import { useProfile } from '@/lib/hooks/useProfile';
import { useHabits } from '@/lib/hooks/useHabits';
import { useEquipped } from '@/lib/hooks/useEquipped';
import { useWeather } from '@/lib/hooks/useWeather';
import { StatsBar } from '@/components/game/StatsBar';
import { SceneStage } from '@/components/scene/SceneStage';
import { RewardToast } from '@/components/game/RewardToast';
import { PixelText } from '@/components/ui/PixelText';
import { MonoText } from '@/components/ui/MonoText';
import { Panel } from '@/components/ui/Panel';
import { Column } from '@/components/ui/Screen';
import { FadeIn } from '@/components/ui/FadeIn';
import { useLayout } from '@/lib/ui/layout';
import { getDayPhase } from '@/lib/game/sky';
import { theme } from '@/lib/ui/theme';
import type { Habit, RewardResult } from '@/lib/game/types';
import { useScreenFocused } from '@/lib/ui/useScreenFocused';

const DIFFICULTY = {
  easy: { label: 'fácil', color: theme.green, soft: theme.greenSoft, line: theme.greenLine },
  medium: { label: 'médio', color: theme.gold, soft: theme.goldSoft, line: theme.goldLine },
  hard: { label: 'difícil', color: theme.red, soft: theme.redSoft, line: theme.redLine },
} as const;

const GREETING = { morning: 'bom dia', day: 'boa tarde', sunset: 'boa noite', night: 'boa madrugada' } as const;

function DifficultyChip({ difficulty }: { difficulty: Habit['difficulty'] }) {
  const d = DIFFICULTY[difficulty];
  return (
    <View
      style={{
        backgroundColor: d.soft,
        borderWidth: 1,
        borderColor: d.line,
        borderRadius: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
      }}
    >
      <MonoText size="xs" style={{ color: d.color, fontSize: 10, lineHeight: 14 }}>{d.label}</MonoText>
    </View>
  );
}

// Linha de hábito. Antes cada uma era um card com borda e margem própria: cinco
// hábitos viravam cinco retângulos empilhados, e a repetição da moldura pesava
// mais na tela do que o conteúdo. Agora são linhas de um painel só, separadas
// por fio — o olho lê uma lista, não uma pilha de caixas.
function HabitRow({
  habit, done, first, onComplete,
}: { habit: Habit; done: boolean; first: boolean; onComplete: () => void }) {
  return (
    <Pressable
      onPress={done ? undefined : onComplete}
      disabled={done}
      style={({ pressed }) => ({
        backgroundColor: pressed && !done ? theme.cardHover : 'transparent',
        borderTopWidth: first ? 0 : 1,
        borderTopColor: theme.lineSoft,
        paddingVertical: 14,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 13,
      })}
    >
      <View
        style={{
          width: 20, height: 20, borderRadius: 4, borderWidth: 2,
          borderColor: done ? theme.green : theme.faint,
          backgroundColor: done ? theme.green : 'transparent',
          alignItems: 'center', justifyContent: 'center',
        }}
      >
        {done && <MonoText size="xs" style={{ color: theme.onAccent, fontSize: 11, lineHeight: 13 }}>✓</MonoText>}
      </View>

      <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
        <MonoText
          size="sm"
          tone={done ? 'faint' : 'ink'}
          numberOfLines={1}
          style={done ? { textDecorationLine: 'line-through' } : undefined}
        >
          {habit.name}
        </MonoText>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <DifficultyChip difficulty={habit.difficulty} />
          {habit.current_streak > 0 && (
            <MonoText size="xs" tone="red" style={{ fontSize: 10 }}>▲ {habit.current_streak}d</MonoText>
          )}
        </View>
      </View>

      {!done && <MonoText size="xs" tone="faint">concluir</MonoText>}
    </Pressable>
  );
}

/** Um bloco por hábito do dia, aceso ao concluir — mesma linguagem da barra de XP. */
function DayTrack({ total, done }: { total: number; done: number }) {
  if (total === 0) return null;
  return (
    <View style={{ flexDirection: 'row', gap: 3, height: 5, marginTop: 12 }}>
      {Array.from({ length: total }, (_, i) => (
        <View
          key={i}
          style={{
            flex: 1,
            borderRadius: 1,
            backgroundColor: i < done ? theme.green : theme.field,
            borderWidth: i < done ? 0 : 1,
            borderColor: theme.lineSoft,
          }}
        />
      ))}
    </View>
  );
}

export default function HomeScreen() {
  const focused = useScreenFocused();
  const { user, signOut } = useAuth();
  const { profile, level, xpProgress, loading: profileLoading } = useProfile(user?.id);
  const { habits, completedTodayIds, complete } = useHabits(user?.id);
  const { equippedMap } = useEquipped(user?.id);
  const { weather } = useWeather();
  const [lastReward, setLastReward] = useState<RewardResult | null>(null);

  const [arranging, setArranging] = useState(false);
  const [layout, setLayout] = useState<UserLayout>({});
  const [savedLayout, setSavedLayout] = useState<UserLayout>({});

  // o arranjo vem junto do perfil (select('*')); sem a migration 007 o campo
  // volta indefinido e a cena renderiza no padrão, sem quebrar
  useEffect(() => {
    const parsed = parseUserLayout((profile as { scene_layout?: unknown } | null)?.scene_layout);
    setLayout(parsed);
    setSavedLayout(parsed);
  }, [profile]);

  async function saveLayout() {
    if (!user) return;
    const { error } = await supabase
      .from('profiles')
      .update({ scene_layout: layout })
      .eq('id', user.id);
    if (error) {
      showAlert('Não deu para salvar', 'O arranjo continua na tela, mas não foi gravado.');
      return;
    }
    setSavedLayout(layout);
    setArranging(false);
  }
  const { isDesktop, sceneSize, gutter, topInset, tabBarHeight } = useLayout();

  const todayHabits = habits.slice(0, isDesktop ? 5 : 3);
  const doneCount = habits.filter(h => completedTodayIds.has(h.id)).length;
  const allDone = habits.length > 0 && doneCount === habits.length;

  async function handleComplete(habit: Habit) {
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

  if (!focused) return null;

  const scene = (
    <FadeIn>
      <SceneStage
        equippedMap={equippedMap}
        size={sceneSize}
        weather={weather}
        layout={layout}
        onPressShop={() => router.push('/(app)/shop')}
        actionLabel={arranging ? 'salvar arranjo ✓' : 'reorganizar ✥'}
        onPressAction={arranging ? saveLayout : () => setArranging(true)}
        overlay={
          arranging ? (
            <ArrangeMode
              dim={sceneSize}
              layout={layout}
              equippedMap={equippedMap}
              onChange={(slot, dx, dy) => setLayout(prev => ({ ...prev, [slot]: { dx, dy } }))}
              onCancel={() => { setLayout(savedLayout); setArranging(false); }}
              onReset={() => setLayout({})}
            />
          ) : null
        }
      />
    </FadeIn>
  );

  const habitsPanel = (
    <FadeIn delay={150}>
      <Panel>
        <View style={{ paddingHorizontal: 16, paddingTop: 15, paddingBottom: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <MonoText size="xs" tone="muted" style={{ letterSpacing: 1.5, textTransform: 'uppercase' }}>
              hábitos de hoje
            </MonoText>
            {habits.length > 0 && (
              <MonoText size="xs" tone={allDone ? 'green' : 'faint'}>
                {allDone ? 'tudo feito ✓' : `${doneCount}/${habits.length}`}
              </MonoText>
            )}
          </View>
          <DayTrack total={habits.length} done={doneCount} />
        </View>

        <View style={{ borderTopWidth: 1, borderTopColor: theme.glassLine }}>
          {todayHabits.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 44, gap: 8 }}>
              <MonoText size="sm" tone="faint">nenhum hábito ainda</MonoText>
              <MonoText size="xs" tone="faint" style={{ textAlign: 'center' }}>
                crie o primeiro na aba HÁBITOS
              </MonoText>
            </View>
          ) : (
            todayHabits.map((habit, i) => (
              <HabitRow
                key={habit.id}
                habit={habit}
                first={i === 0}
                done={completedTodayIds.has(habit.id)}
                onComplete={() => handleComplete(habit)}
              />
            ))
          )}
        </View>

        {habits.length > todayHabits.length && (
          <Pressable
            onPress={() => router.push('/(app)/habits')}
            style={({ pressed }) => ({
              paddingVertical: 13,
              alignItems: 'center',
              borderTopWidth: 1,
              borderTopColor: theme.glassLine,
              backgroundColor: pressed ? theme.cardHover : theme.glassRaise,
            })}
          >
            {({ pressed }) => (
              <MonoText size="xs" tone={pressed ? 'ink' : 'muted'}>
                ver todos os {habits.length} hábitos →
              </MonoText>
            )}
          </Pressable>
        )}
      </Panel>
    </FadeIn>
  );

  return (
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
      <RewardToast reward={lastReward} onDismiss={() => setLastReward(null)} />

      {/* Cabeçalho com a mesma faixa das outras telas (fundo + fio inferior de
          borda a borda). A home era a única sem ela, e por isso parecia uma
          página solta em vez do começo de um app. */}
      <View
        style={{
          paddingTop: topInset,
          paddingBottom: 14,
          backgroundColor: theme.headerBg,
          borderBottomWidth: 1,
          borderBottomColor: theme.line,
        }}
      >
        <Column>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <View style={{ gap: 6, flexShrink: 1 }}>
              <PixelText size="sm">
                <PixelText size="sm" style={{ color: theme.ink }}>habit</PixelText>
                <PixelText size="sm" style={{ color: theme.green }}>.exe</PixelText>
              </PixelText>
              {profile && (
                <MonoText size="xs" tone="faint" numberOfLines={1}>
                  {GREETING[getDayPhase(new Date().getHours())]}, {profile.username}
                </MonoText>
              )}
            </View>
            <View style={{ flexDirection: 'row', gap: 18 }}>
              <Pressable onPress={() => router.push('/(app)/profile')} hitSlop={8}>
                {({ pressed }) => <MonoText size="xs" tone={pressed ? 'ink' : 'muted'}>perfil</MonoText>}
              </Pressable>
              <Pressable onPress={handleSignOut} hitSlop={8}>
                {({ pressed }) => <MonoText size="xs" tone={pressed ? 'red' : 'faint'}>sair</MonoText>}
              </Pressable>
            </View>
          </View>
        </Column>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingTop: 20, paddingBottom: tabBarHeight + 32 }}>
        <Column>
          {!profileLoading && profile && (
            <View style={{ marginBottom: isDesktop ? 28 : 24 }}>
              <StatsBar
                level={level}
                xpCurrent={xpProgress.current}
                xpRequired={xpProgress.required}
                coins={profile.coins}
                streak={profile.streak_days}
              />
            </View>
          )}

          {isDesktop ? (
            <View style={{ flexDirection: 'row', gap: gutter * 1.5, alignItems: 'flex-start' }}>
              <View style={{ flexShrink: 0 }}>{scene}</View>
              <View style={{ flex: 1, minWidth: 0 }}>{habitsPanel}</View>
            </View>
          ) : (
            <View style={{ gap: 28 }}>
              {scene}
              {habitsPanel}
            </View>
          )}
        </Column>
      </ScrollView>
    </View>
  );
}
