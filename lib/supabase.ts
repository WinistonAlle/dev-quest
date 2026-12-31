import 'react-native-url-polyfill/auto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
const url = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '', key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';
/** Sem banco configurado o jogo roda inteiro no aparelho e as telas de conta somem. */
export const cloudReady = /^https:\/\/[a-z0-9]+\.supabase\.co/.test(url) && !url.includes('your-project') && key.length > 20;
const secure = { getItem: (k: string) => SecureStore.getItemAsync(k), setItem: (k: string, v: string) => SecureStore.setItemAsync(k, v), removeItem: (k: string) => SecureStore.deleteItemAsync(k) };
export const supabase: SupabaseClient | null = cloudReady ? createClient(url, key, { auth: { storage: Platform.OS === 'web' ? undefined : secure, autoRefreshToken: true, persistSession: true, detectSessionInUrl: Platform.OS === 'web' } }) : null;
