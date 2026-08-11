import { useState } from 'react';
import { View, ScrollView, Pressable, FlatList, ActivityIndicator, Image } from 'react-native';
import { showAlert, showConfirm } from '@/lib/ui/dialogs';
import { useAuth } from '@/lib/auth/AuthContext';
import { useProfile } from '@/lib/hooks/useProfile';
import { useShop } from '@/lib/hooks/useShop';
import { MonoText } from '@/components/ui/MonoText';
import { Column, EmptyState } from '@/components/ui/Screen';
import { PixelText } from '@/components/ui/PixelText';
import { getSprite } from '@/lib/game/spriteAssets';
import { useLayout } from '@/lib/ui/layout';
import { theme } from '@/lib/ui/theme';
import type { Item, Slot } from '@/lib/game/types';
import { useScreenFocused } from '@/lib/ui/useScreenFocused';

type Category = 'ALL' | 'SETUP';

const SETUP_SLOTS: Slot[] = ['monitor', 'keyboard', 'chair', 'desk', 'window', 'environment', 'peripherals'];

const SLOT_LABEL: Record<Slot, string> = {
  monitor: 'monitor', keyboard: 'teclado', chair: 'cadeira',
  desk: 'mesa', environment: 'ambiente', peripherals: 'periféricos', window: 'janela',
  skin_tone: 'pele', hair: 'cabelo', outfit: 'roupa', accessory: 'acessório',
};

export default function ShopScreen() {
  const focused = useScreenFocused();
  const { user } = useAuth();
  const { profile, level, loading: profileLoading, refresh: refreshProfile } = useProfile(user?.id);
  const { items, userItemIds, equippedMap, loading, error, buy, equip } = useShop(user?.id);
  const [category, setCategory] = useState<Category>('ALL');
  const [slotFilter, setSlotFilter] = useState<Slot | null>(null);
  const { shopColumns, gutter, topInset, tabBarHeight } = useLayout();

  const chipSlots: Slot[] = category === 'SETUP' ? SETUP_SLOTS : [];

  const filteredItems = items.filter(item => {
    if (item.item_type === 'avatar') return false;
    if (category === 'SETUP' && item.item_type !== 'setup') return false;
    if (slotFilter && item.slot !== slotFilter) return false;
    return true;
  });

  async function handleBuy(item: Item) {
    if (!profile) return;
    if (item.is_plus && !profile.is_plus) {
      showAlert('Item Plus', 'Este item requer o plano Plus.');
      return;
    }
    if (level < item.required_level) {
      showAlert('Nivel insuficiente', `Voce precisa ser nivel ${item.required_level}.`);
      return;
    }
    showConfirm({
      title: 'Comprar item?',
      message: `${item.name}\nPreco: ${item.price_coins} coins`,
      confirmLabel: 'Comprar',
      onConfirm: async () => {
        const result = await buy(item, profile.coins);
        if (result.success) {
          await refreshProfile();
          showAlert('Comprado!', `${item.name} adicionado ao inventario.`);
        } else {
          showAlert('Erro', result.error ?? 'Nao foi possivel comprar.');
        }
      },
    });
  }

  function handleCategoryPress(cat: Category) {
    setCategory(cat);
    setSlotFilter(null);
  }

if (!focused) return null;

    if (loading || profileLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={theme.green} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, backgroundColor: 'transparent', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <MonoText size="sm" tone="red">erro ao carregar a loja</MonoText>
      </View>
    );
  }

  const chip = (active: boolean) => ({
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 6,
    borderWidth: 1,
    backgroundColor: active ? theme.chip : 'transparent',
    borderColor: active ? theme.gold : theme.chipLine,
  });

  return (
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
      <View style={{ paddingTop: topInset, paddingBottom: 14, backgroundColor: theme.headerBg, borderBottomWidth: 1, borderBottomColor: theme.line }}>
        <Column>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <PixelText size="sm" style={{ color: theme.ink }}>LOJA</PixelText>
            <MonoText size="sm" tone="gold">{profile?.coins ?? 0} moedas</MonoText>
          </View>

          <View style={{ flexDirection: 'row', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
            {(['ALL', 'SETUP'] as Category[]).map(cat => (
              <Pressable key={cat} onPress={() => handleCategoryPress(cat)} style={chip(category === cat)}>
                <MonoText size="xs" tone={category === cat ? 'gold' : 'muted'}>
                  {cat === 'ALL' ? 'tudo' : 'setup'}
                </MonoText>
              </Pressable>
            ))}
            {chipSlots.map(slot => (
              <Pressable
                key={slot}
                onPress={() => setSlotFilter(slotFilter === slot ? null : slot)}
                style={chip(slotFilter === slot)}
              >
                <MonoText size="xs" tone={slotFilter === slot ? 'gold' : 'muted'}>{SLOT_LABEL[slot]}</MonoText>
              </Pressable>
            ))}
          </View>
        </Column>
      </View>

      <FlatList
        data={filteredItems}
        keyExtractor={item => item.id}
        numColumns={shopColumns}
        key={shopColumns}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingTop: 20, paddingBottom: tabBarHeight + 32 }}
        columnWrapperStyle={{ gap: 12, paddingHorizontal: gutter, maxWidth: 1120, alignSelf: 'center', width: '100%' }}
        ListEmptyComponent={<EmptyState title="nenhum item nessa categoria" />}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        renderItem={({ item }) => {
          const owned = userItemIds.has(item.id);
          const equipped = equippedMap.get(item.slot) === item.asset_key;
          const plusLocked = item.is_plus && !(profile?.is_plus);
          const levelLocked = profile ? level < item.required_level : true;
          const locked = plusLocked || levelLocked;
          const sprite = getSprite(item.asset_key);

          return (
            <View
              style={{
                flex: 1 / shopColumns,
                backgroundColor: theme.card,
                borderWidth: 1,
                borderColor: equipped ? theme.gold : theme.line,
                borderRadius: 10,
                padding: 14,
                gap: 10,
                opacity: plusLocked ? 0.65 : 1,
              }}
            >
              <View style={{ height: 92, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.field, borderRadius: 8 }}>
                {sprite ? (
                  <Image source={sprite.src} style={{ width: 72, height: 72 }} resizeMode="contain" />
                ) : (
                  <MonoText size="xs" tone="faint" style={{ textAlign: 'center' }}>{item.asset_key}</MonoText>
                )}
              </View>

              <View style={{ gap: 3 }}>
                <MonoText size="sm" numberOfLines={1}>{item.name}</MonoText>
                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <MonoText size="xs" tone="gold">
                    {item.price_coins === 0 ? 'grátis' : `${item.price_coins} moedas`}
                  </MonoText>
                  {item.required_level > 1 && (
                    <MonoText size="xs" tone={levelLocked ? 'red' : 'faint'}>lvl {item.required_level}</MonoText>
                  )}
                  {item.is_plus && <MonoText size="xs" style={{ color: '#c084fc' }}>plus</MonoText>}
                </View>
              </View>

              {equipped ? (
                <View style={{ backgroundColor: theme.gold, paddingVertical: 8, alignItems: 'center', borderRadius: 6 }}>
                  <MonoText size="xs" style={{ color: theme.onAccent }}>equipado</MonoText>
                </View>
              ) : owned ? (
                <Pressable onPress={() => equip(item)} style={({ pressed }) => ({
                  backgroundColor: pressed ? theme.ink : theme.green,
                  paddingVertical: 8, alignItems: 'center', borderRadius: 6,
                })}>
                  <MonoText size="xs" style={{ color: theme.onAccent }}>equipar</MonoText>
                </Pressable>
              ) : (
                <Pressable
                  onPress={() => handleBuy(item)}
                  disabled={locked}
                  style={({ pressed }) => ({
                    backgroundColor: locked ? theme.field : pressed ? theme.chipLine : theme.chip,
                    borderWidth: 1,
                    borderColor: locked ? theme.line : theme.chipLine,
                    paddingVertical: 8, alignItems: 'center', borderRadius: 6,
                  })}
                >
                  <MonoText size="xs" tone={locked ? 'faint' : 'ink'}>
                    {plusLocked ? 'só no plus' : levelLocked ? `nível ${item.required_level}` : 'comprar'}
                  </MonoText>
                </Pressable>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}
