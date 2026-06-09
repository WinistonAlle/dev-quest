import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { calculateLevel, xpForCurrentLevel } from '@/lib/game/levelup';
import type { Profile } from '@/lib/game/types';

interface ProfileState {
  profile: Profile | null;
  level: number;
  xpProgress: { current: number; required: number };
  loading: boolean;
  error: string | null;
}

interface UseProfileReturn extends ProfileState {
  addReward: (coins: number, xp: number) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useProfile(userId: string | undefined): UseProfileReturn {
  const [state, setState] = useState<ProfileState>({
    profile: null,
    level: 1,
    xpProgress: { current: 0, required: 100 },
    loading: true,
    error: null,
  });

  const fetchProfile = useCallback(async () => {
    if (!userId) return;
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      setState(s => ({ ...s, loading: false, error: error.message }));
      return;
    }

    const profile = data as Profile;
    setState({
      profile,
      level: calculateLevel(profile.xp),
      xpProgress: xpForCurrentLevel(profile.xp),
      loading: false,
      error: null,
    });
  }, [userId]);

  useEffect(() => {
    fetchProfile();

    if (!userId) return;
    const channel = supabase
      .channel(`profile:${userId}`)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'profiles', filter: `id=eq.${userId}` },
        () => fetchProfile()
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [userId, fetchProfile]);

  const addReward = useCallback(async (coins: number, xp: number) => {
    if (!userId || !state.profile) return;
    const newXp = state.profile.xp + xp;
    const newCoins = state.profile.coins + coins;
    const newLevel = calculateLevel(newXp);

    await supabase
      .from('profiles')
      .update({ xp: newXp, coins: newCoins, level: newLevel })
      .eq('id', userId);
  }, [userId, state.profile]);

  return { ...state, addReward, refresh: fetchProfile };
}
