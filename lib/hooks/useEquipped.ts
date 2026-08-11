import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { PREVIEW, PREVIEW_EQUIPPED } from '@/lib/dev/preview';
import type { Slot } from '@/lib/game/types';

type EquippedRow = { slot: Slot; items: { asset_key: string } | { asset_key: string }[] | null };

export function buildEquippedMap(rows: EquippedRow[]): Map<Slot, string> {
  const map = new Map<Slot, string>();
  for (const row of rows) {
    const joined = row.items;
    const assetKey = Array.isArray(joined) ? joined[0]?.asset_key : joined?.asset_key;
    if (assetKey) map.set(row.slot, assetKey);
  }
  return map;
}

interface UseEquippedReturn {
  equippedMap: Map<Slot, string>;
  loading: boolean;
  refresh: () => Promise<void>;
}

export function useEquipped(userId: string | undefined): UseEquippedReturn {
  const [equippedMap, setEquippedMap] = useState<Map<Slot, string>>(new Map());
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    if (!userId) {
      setLoading(false);
      return;
    }
    if (PREVIEW) {
      setEquippedMap(PREVIEW_EQUIPPED);
      setLoading(false);
      return;
    }
    const { data, error } = await supabase
      .from('equipped_items')
      .select('slot, items(asset_key)')
      .eq('user_id', userId);

    if (error) {
      setLoading(false);
      return;
    }

    setEquippedMap(buildEquippedMap((data ?? []) as unknown as EquippedRow[]));
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { equippedMap, loading, refresh: fetch };
}
