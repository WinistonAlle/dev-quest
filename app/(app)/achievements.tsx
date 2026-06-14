import { View, FlatList, ActivityIndicator } from 'react-native';
import { useAuth } from '@/lib/auth/AuthContext';
import { useAchievements } from '@/lib/hooks/useAchievements';
import { PixelText } from '@/components/ui/PixelText';
import { theme } from '@/lib/ui/theme';

export default function AchievementsScreen() {
  const { user } = useAuth();
  const { catalog, unlockedIds, loading } = useAchievements(user?.id);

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
      <View style={{ paddingTop: 48, paddingHorizontal: 16, paddingBottom: 12, backgroundColor: 'rgba(16,22,46,0.72)', borderBottomWidth: 2, borderBottomColor: theme.line, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <PixelText size="sm" style={{ color: theme.gold }}>CONQUISTAS</PixelText>
        <PixelText size="xs" style={{ color: theme.muted }}>{unlocked.length}/{catalog.length}</PixelText>
      </View>

      <FlatList
        data={ordered}
        keyExtractor={a => a.id}
        numColumns={2}
        contentContainerStyle={{ padding: 12, gap: 8 }}
        columnWrapperStyle={{ gap: 8 }}
        renderItem={({ item }) => {
          const isUnlocked = unlockedIds.has(item.id);
          return (
            <View style={{
              flex: 1,
              backgroundColor: isUnlocked ? '#10162e' : '#0d0d1a',
              borderWidth: 2,
              borderColor: isUnlocked ? '#ffd700' : '#0d0e16',
              padding: 12,
              gap: 8,
              alignItems: 'center',
              opacity: isUnlocked ? 1 : 0.4,
            }}>
              {/* Badge icon placeholder */}
              <View style={{
                width: 48,
                height: 48,
                backgroundColor: isUnlocked ? '#232742' : '#111111',
                borderWidth: 2,
                borderColor: isUnlocked ? '#ffd700' : '#333333',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <PixelText size="xs" style={{ color: isUnlocked ? '#ffd700' : '#333333', textAlign: 'center', fontSize: 6, lineHeight: 9 }}>
                  {isUnlocked ? item.badge_asset_key.replace('badge_', '').toUpperCase() : '???'}
                </PixelText>
              </View>

              <PixelText size="xs" style={{ color: isUnlocked ? '#ffd700' : '#333333', textAlign: 'center' }}>
                {isUnlocked ? item.name : '?????'}
              </PixelText>

              {isUnlocked && (
                <PixelText size="xs" style={{ color: '#888888', textAlign: 'center', fontSize: 6, lineHeight: 10 }}>
                  {item.description}
                </PixelText>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}
