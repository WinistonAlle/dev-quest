import { useEffect } from 'react';
import { Platform } from 'react-native';
import { Redirect } from 'expo-router';
import { getSave } from '@/lib/core/store';
// Em produção a raiz já É a landing (tools/build-web.mjs). Isto cobre o dev e o nativo.
export default function Index() { const web = Platform.OS === 'web'; useEffect(() => { if (web) window.location.replace('/landing.html'); }, [web]); return web ? null : <Redirect href={getSave() ? '/home' : '/start'} />; }
