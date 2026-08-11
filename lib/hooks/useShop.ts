import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { PREVIEW, PREVIEW_ITEMS, PREVIEW_OWNED, PREVIEW_EQUIPPED } from '@/lib/dev/preview';
import { buildEquippedMap } from '@/lib/hooks/useEquipped';
import { checkAndUnlockAchievements } from '@/lib/hooks/useAchievements';
import type { Item, Slot, Achievement } from '@/lib/game/types';

export function canAfford(coins: number, item: Item): boolean {
  return coins >= item.price_coins;
}

export function buildUserItemIds(rows: { item_id: string }[]): Set<string> {
  return new Set(rows.map(r => r.item_id));
}

interface UseShopReturn {
  items: Item[];
  userItemIds: Set<string>;
  equippedMap: Map<Slot, string>;
  loading: boolean;
  error: string | null;
  buy: (item: Item, currentCoins: number) => Promise<{ success: boolean; error?: string; newAchievements?: Achievement[] }>;
  equip: (item: Item) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useShop(userId: string | undefined): UseShopReturn {
  const [items, setItems] = useState<Item[]>([]);
  const [userItemIds, setUserItemIds] = useState<Set<string>>(new Set());
  const [equippedMap, setEquippedMap] = useState<Map<Slot, string>>(new Map());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    if (!userId) {
      setLoading(false);
      return;
    }
    if (PREVIEW) {
      setItems(PREVIEW_ITEMS);
      setUserItemIds(new Set(PREVIEW_OWNED));
      setEquippedMap(PREVIEW_EQUIPPED);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);

    const [itemsRes, userItemsRes, equippedRes] = await Promise.all([
      supabase.from('items').select('*').order('slot').order('sort_order'),
      supabase.from('user_items').select('item_id').eq('user_id', userId),
      supabase.from('equipped_items').select('slot, items(asset_key)').eq('user_id', userId),
    ]);

    if (itemsRes.error) {
      setError(itemsRes.error.message);
      setLoading(false);
      return;
    }

    setItems((itemsRes.data ?? []) as Item[]);
    setUserItemIds(buildUserItemIds((userItemsRes.data ?? []) as { item_id: string }[]));
    setEquippedMap(buildEquippedMap((equippedRes.data ?? []) as unknown as Parameters<typeof buildEquippedMap>[0]));
    setLoading(false);
  }, [userId]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const buy = useCallback(
    async (item: Item, currentCoins: number): Promise<{ success: boolean; error?: string; newAchievements?: Achievement[] }> => {
      if (!userId) return { success: false, error: 'Usuário não autenticado' };
      if (!canAfford(currentCoins, item)) return { success: false, error: 'Moedas insuficientes' };

      // saldo fresco do banco: o valor da UI pode estar desatualizado entre abrir o diálogo e confirmar
      const { data: freshProfile, error: freshErr } = await supabase
        .from('profiles')
        .select('coins')
        .eq('id', userId)
        .single();
      if (freshErr || !freshProfile) return { success: false, error: freshErr?.message ?? 'Perfil não encontrado' };
      if (!canAfford(freshProfile.coins, item)) return { success: false, error: 'Moedas insuficientes' };

      // insere o item primeiro: se falhar (ex.: compra duplicada), nenhuma moeda é debitada
      const { error: invErr } = await supabase
        .from('user_items')
        .insert({ user_id: userId, item_id: item.id });
      if (invErr) return { success: false, error: invErr.message };

      const { error: profileErr } = await supabase
        .from('profiles')
        .update({ coins: freshProfile.coins - item.price_coins })
        .eq('id', userId);
      if (profileErr) return { success: false, error: profileErr.message };

      const { data } = await supabase
        .from('user_items').select('item_id').eq('user_id', userId);
      setUserItemIds(buildUserItemIds((data ?? []) as { item_id: string }[]));

      const newAchievements = await checkAndUnlockAchievements(userId);
      return { success: true, newAchievements };
    },
    [userId],
  );

  const equip = useCallback(
    async (item: Item): Promise<void> => {
      if (!userId) return;
      await supabase
        .from('equipped_items')
        .upsert({ user_id: userId, slot: item.slot, item_id: item.id });
      const { data } = await supabase
        .from('equipped_items').select('slot, items(asset_key)').eq('user_id', userId);
      setEquippedMap(buildEquippedMap((data ?? []) as unknown as Parameters<typeof buildEquippedMap>[0]));
    },
    [userId],
  );

  return { items, userItemIds, equippedMap, loading, error, buy, equip, refresh: fetchAll };
}
