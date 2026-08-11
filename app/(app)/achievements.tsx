import { View, FlatList, ActivityIndicator } from 'react-native';
import { useAuth } from '@/lib/auth/AuthContext';
import { useAchievements } from '@/lib/hooks/useAchievements';
import { PixelText } from '@/components/ui/PixelText';
import { MonoText } from '@/components/ui/MonoText';
import { Column, EmptyState } from '@/components/ui/Screen';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useLayout } from '@/lib/ui/layout';
import { theme } from '@/lib/ui/theme';
import { useScreenFocused } from '@/lib/ui/useScreenFocused';

export default function AchievementsScreen() {
  const focused = useScreenFocused();
  const { user } = useAuth();
  const { catalog, unlockedIds, loading } = useAchievements(user?.id);
  const { shopColumns, gutter, topInset, tabBarHeight } = useLayout();

if (!focused) return null;

    if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={theme.green} />
      </View>
    );
  }

  const unlocked = catalog.filter(a => unlockedIds.has(a.id));
  const locked = catalog.filter(a => !unlockedIds.has(a.id));
  const ordered = [...unlocked, ...locked];

  return (
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
      <View style={{ paddingTop: topInset, paddingBottom: 16, backgroundColor: theme.headerBg, borderBottomWidth: 1, borderBottomColor: theme.line }}>
        <Column>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <PixelText size="sm" style={{ color: theme.ink }}>CONQUISTAS</PixelText>
            <MonoText size="sm" tone="gold">{unlocked.length} de {catalog.length}</MonoText>
          </View>
          <ProgressBar current={unlocked.length} max={catalog.length || 1} color={theme.gold} />
        </Column>
      </View>

      <FlatList
        data={ordered}
        keyExtractor={a => a.id}
        numColumns={shopColumns}
        key={shopColumns}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingTop: 20, paddingBottom: tabBarHeight + 32 }}
        columnWrapperStyle={{ gap: 12, paddingHorizontal: gutter, maxWidth: 1120, alignSelf: 'center', width: '100%' }}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListEmptyComponent={<EmptyState title="nenhuma conquista no catálogo" />}
        renderItem={({ item }) => {
          const isUnlocked = unlockedIds.has(item.id);
          return (
            <View
              style={{
                flex: 1 / shopColumns,
                backgroundColor: theme.card,
                borderWidth: 1,
                borderColor: isUnlocked ? theme.gold : theme.line,
                borderRadius: 10,
                padding: 16,
                gap: 10,
                alignItems: 'center',
                opacity: isUnlocked ? 1 : 0.55,
              }}
            >
              <View
                style={{
                  width: 52, height: 52, borderRadius: 26,
                  backgroundColor: isUnlocked ? theme.chip : theme.field,
                  borderWidth: 1,
                  borderColor: isUnlocked ? theme.gold : theme.line,
                  alignItems: 'center', justifyContent: 'center',
                }}
              >
                <MonoText size="md" tone={isUnlocked ? 'gold' : 'faint'}>
                  {isUnlocked ? '★' : '?'}
                </MonoText>
              </View>

              <MonoText size="sm" tone={isUnlocked ? 'gold' : 'faint'} style={{ textAlign: 'center' }}>
                {isUnlocked ? item.name : 'bloqueada'}
              </MonoText>

              <MonoText size="xs" tone="faint" style={{ textAlign: 'center' }}>
                {item.description}
              </MonoText>
            </View>
          );
        }}
      />
    </View>
  );
}
