import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { calculateLevel, xpForCurrentLevel } from '@/lib/game/levelup';
import { PREVIEW, PREVIEW_PROFILE } from '@/lib/dev/preview';
import type { Profile } from '@/lib/game/types';

interface ProfileState {
  profile: Profile | null;
  level: number;
  xpProgress: { current: number; required: number };
  loading: boolean;
  error: string | null;
}

interface UseProfileReturn extends ProfileState {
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
    if (PREVIEW) {
      setState({
        profile: PREVIEW_PROFILE,
        level: calculateLevel(PREVIEW_PROFILE.xp),
        xpProgress: xpForCurrentLevel(PREVIEW_PROFILE.xp),
        loading: false,
        error: null,
      });
      return;
    }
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

    if (!userId || PREVIEW) return;
    const channel = supabase
      .channel(`profile:${userId}`)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'profiles', filter: `id=eq.${userId}` },
        () => fetchProfile()
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [userId, fetchProfile]);

  return { ...state, refresh: fetchProfile };
}
