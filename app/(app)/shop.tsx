import { useState } from 'react';
import { View, ScrollView, TouchableOpacity, FlatList, ActivityIndicator, Image } from 'react-native';
import { showAlert, showConfirm } from '@/lib/ui/dialogs';
import { useAuth } from '@/lib/auth/AuthContext';
import { useProfile } from '@/lib/hooks/useProfile';
import { useShop } from '@/lib/hooks/useShop';
import { PixelText } from '@/components/ui/PixelText';
import { getSprite } from '@/lib/game/spriteAssets';
import { theme } from '@/lib/ui/theme';
import type { Item, Slot } from '@/lib/game/types';

type Category = 'ALL' | 'SETUP';

const SETUP_SLOTS: Slot[] = ['monitor', 'keyboard', 'chair', 'desk', 'window', 'environment', 'peripherals'];

const SLOT_LABEL: Record<Slot, string> = {
  monitor: 'MONITOR', keyboard: 'TECLADO', chair: 'CADEIRA',
  desk: 'MESA', environment: 'AMBIENTE', peripherals: 'PERIFERICOS', window: 'JANELA',
  skin_tone: 'PELE', hair: 'CABELO', outfit: 'ROUPA', accessory: 'ACESSORIO',
};

export default function ShopScreen() {
  const { user } = useAuth();
  const { profile, level, loading: profileLoading, refresh: refreshProfile } = useProfile(user?.id);
  const { items, userItemIds, equippedMap, loading, error, buy, equip } = useShop(user?.id);
  const [category, setCategory] = useState<Category>('ALL');
  const [slotFilter, setSlotFilter] = useState<Slot | null>(null);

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
        <PixelText size="xs" style={{ color: theme.red, textAlign: 'center' }}>ERRO AO CARREGAR LOJA</PixelText>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
      {/* Header */}
      <View style={{ paddingTop: 48, paddingHorizontal: 16, paddingBottom: 12, backgroundColor: 'rgba(16,22,46,0.72)', borderBottomWidth: 2, borderBottomColor: theme.line, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <PixelText size="sm" style={{ color: theme.gold }}>LOJA</PixelText>
        <PixelText size="xs" style={{ color: theme.gold }}>$ {profile?.coins ?? 0}</PixelText>
      </View>

      {/* Category tabs */}
      <View style={{ flexDirection: 'row', backgroundColor: '#10162e', borderBottomWidth: 2, borderBottomColor: '#232742', paddingHorizontal: 16, paddingVertical: 8, gap: 8 }}>
        {(['ALL', 'SETUP'] as Category[]).map(cat => (
          <TouchableOpacity
            key={cat}
            onPress={() => handleCategoryPress(cat)}
            style={{ paddingHorizontal: 12, paddingVertical: 6, backgroundColor: category === cat ? '#ffd700' : '#232742', borderWidth: 2, borderColor: category === cat ? '#ffd700' : '#333355' }}
          >
            <PixelText size="xs" style={{ color: category === cat ? '#0d0e16' : '#888888' }}>{cat}</PixelText>
          </TouchableOpacity>
        ))}
      </View>

      {/* Slot chips */}
      {chipSlots.length > 0 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ backgroundColor: '#10162e', borderBottomWidth: 1, borderBottomColor: '#232742' }} contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 6, gap: 6, flexDirection: 'row' }}>
          {chipSlots.map(slot => (
            <TouchableOpacity
              key={slot}
              onPress={() => setSlotFilter(slotFilter === slot ? null : slot)}
              style={{ paddingHorizontal: 10, paddingVertical: 4, backgroundColor: slotFilter === slot ? '#e94560' : '#232742', borderWidth: 1, borderColor: slotFilter === slot ? '#e94560' : '#333355' }}
            >
              <PixelText size="xs" style={{ color: slotFilter === slot ? '#ffffff' : '#888888' }}>{SLOT_LABEL[slot]}</PixelText>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* Item grid */}
      <FlatList
        data={filteredItems}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={{ padding: 12, gap: 8 }}
        columnWrapperStyle={{ gap: 8 }}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', paddingTop: 48 }}>
            <PixelText size="xs" style={{ color: '#444444' }}>NENHUM ITEM</PixelText>
          </View>
        }
        renderItem={({ item }) => {
          const owned = userItemIds.has(item.id);
          const equipped = equippedMap.get(item.slot) === item.asset_key;
          const plusLocked = item.is_plus && !(profile?.is_plus);
          const levelLocked = profile ? level < item.required_level : true;
          return (
            <View style={{ flex: 1, backgroundColor: '#10162e', borderWidth: 2, borderColor: equipped ? '#ffd700' : '#232742', padding: 10, gap: 6, opacity: plusLocked ? 0.6 : 1 }}>
              {getSprite(item.asset_key) ? (
                <Image source={getSprite(item.asset_key)!} style={{ width: 56, height: 56, alignSelf: 'center' }} resizeMode="contain" />
              ) : (
                <PixelText size="xs" style={{ color: '#e0e0e0' }}>{item.asset_key}</PixelText>
              )}
              <PixelText size="xs" style={{ color: '#ffd700' }}>{item.price_coins === 0 ? 'GRATIS' : `${item.price_coins}c`}</PixelText>
              {item.required_level > 1 && (
                <PixelText size="xs" style={{ color: levelLocked ? '#e94560' : '#888888' }}>LVL {item.required_level}</PixelText>
              )}
              {item.is_plus && (
                <PixelText size="xs" style={{ color: '#c084fc' }}>{profile?.is_plus ? 'PLUS' : '[PLUS]'}</PixelText>
              )}
              {equipped ? (
                <View style={{ backgroundColor: '#ffd700', padding: 4, alignItems: 'center' }}>
                  <PixelText size="xs" style={{ color: '#0d0e16' }}>EQUIPADO</PixelText>
                </View>
              ) : owned ? (
                <TouchableOpacity onPress={() => equip(item)} style={{ backgroundColor: '#00ff88', padding: 4, alignItems: 'center' }}>
                  <PixelText size="xs" style={{ color: '#0d0e16' }}>EQUIPAR</PixelText>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity onPress={() => handleBuy(item)} disabled={plusLocked || levelLocked} style={{ backgroundColor: plusLocked || levelLocked ? '#333355' : '#232742', padding: 4, alignItems: 'center', opacity: plusLocked || levelLocked ? 0.5 : 1 }}>
                  <PixelText size="xs" style={{ color: '#e0e0e0' }}>{plusLocked || levelLocked ? 'BLOQUEADO' : 'COMPRAR'}</PixelText>
                </TouchableOpacity>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}
