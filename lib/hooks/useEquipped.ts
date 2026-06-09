import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import type { Slot } from '@/lib/game/types';

type EquippedRow = { slot: Slot; item_id: string };

export function buildEquippedMap(rows: EquippedRow[]): Map<Slot, string> {
  const map = new Map<Slot, string>();
  for (const row of rows) {
    map.set(row.slot, row.item_id);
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
    const { data, error } = await supabase
      .from('equipped_items')
      .select('slot, item_id')
      .eq('user_id', userId);

    if (error) {
      setLoading(false);
      return;
    }

    setEquippedMap(buildEquippedMap((data ?? []) as EquippedRow[]));
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { equippedMap, loading, refresh: fetch };
}
