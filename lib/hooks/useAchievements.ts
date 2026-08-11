import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { PREVIEW, PREVIEW_ACHIEVEMENTS, PREVIEW_UNLOCKED } from '@/lib/dev/preview';
import { getNewlyUnlockedKeys } from '@/lib/game/achievements';
import type { Achievement } from '@/lib/game/types';

interface UseAchievementsReturn {
  catalog: Achievement[];
  unlockedIds: Set<string>;
  loading: boolean;
  refresh: () => Promise<void>;
}

export function useAchievements(userId: string | undefined): UseAchievementsReturn {
  const [catalog, setCatalog] = useState<Achievement[]>([]);
  const [unlockedIds, setUnlockedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  const fetchAll = useCallback(async () => {
    if (!userId) { setLoading(false); return; }
    if (PREVIEW) {
      setCatalog(PREVIEW_ACHIEVEMENTS);
      setUnlockedIds(new Set(PREVIEW_UNLOCKED));
      setLoading(false);
      return;
    }

    const [catalogRes, userAchRes] = await Promise.all([
      supabase.from('achievements').select('*').order('key'),
      supabase.from('user_achievements').select('achievement_id').eq('user_id', userId),
    ]);

    if (catalogRes.data) setCatalog(catalogRes.data as Achievement[]);
    if (userAchRes.data) {
      setUnlockedIds(new Set((userAchRes.data as { achievement_id: string }[]).map(r => r.achievement_id)));
    }
    setLoading(false);
  }, [userId]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  return { catalog, unlockedIds, loading, refresh: fetchAll };
}

/**
 * Checks achievement conditions against current DB state and inserts any newly unlocked ones.
 * Returns the Achievement objects that were just unlocked (for display).
 */
export async function checkAndUnlockAchievements(userId: string): Promise<Achievement[]> {
  const [profileRes, habitCompRes, todosRes, userItemsRes, userAchRes, catalogRes] = await Promise.all([
    supabase.from('profiles').select('level, streak_days').eq('id', userId).single(),
    supabase.from('habit_completions').select('id', { count: 'exact', head: true }).eq('user_id', userId),
    supabase.from('todos').select('id', { count: 'exact', head: true }).eq('user_id', userId).eq('is_completed', true),
    supabase.from('user_items').select('item_id, items(slot)').eq('user_id', userId),
    supabase.from('user_achievements').select('achievement_id').eq('user_id', userId),
    supabase.from('achievements').select('*'),
  ]);

  if (!profileRes.data || !catalogRes.data) return [];

  const profile = profileRes.data as { level: number; streak_days: number };
  const unlockedIds = new Set((userAchRes.data ?? []).map((r: { achievement_id: string }) => r.achievement_id));
  const catalog = catalogRes.data as (Achievement & { id: string })[];

  const unlockedKeys = new Set(
    catalog.filter(a => unlockedIds.has(a.id)).map(a => a.key),
  );

  const SETUP_SLOTS = ['monitor', 'keyboard', 'chair', 'desk', 'environment', 'peripherals'];
  const ownedSetupSlots = new Set<string>();
  type UserItemRow = { items: { slot: string } | { slot: string }[] | null };
  for (const row of (userItemsRes.data ?? []) as unknown as UserItemRow[]) {
    const joined = row.items;
    const slots = Array.isArray(joined) ? joined.map(i => i.slot) : joined ? [joined.slot] : [];
    for (const slot of slots) {
      if (SETUP_SLOTS.includes(slot)) ownedSetupSlots.add(slot);
    }
  }

  const newKeys = getNewlyUnlockedKeys({
    level: profile.level,
    streakDays: profile.streak_days,
    totalHabitCompletions: habitCompRes.count ?? 0,
    totalTodosCompleted: todosRes.count ?? 0,
    ownedSetupSlots,
    unlockedKeys,
  });

  if (newKeys.length === 0) return [];

  const toUnlock = catalog.filter(a => newKeys.includes(a.key));

  await supabase.from('user_achievements').insert(
    toUnlock.map(a => ({ user_id: userId, achievement_id: a.id })),
  );

  return toUnlock;
}
