import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { Redirect, Slot, router, usePathname } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSave } from '@/lib/core/store';
import { theme, transition } from '@/lib/ui/theme';
import { useLayout } from '@/lib/ui/layout';
import { Hud } from '@/components/game/Hud';
import { RoomBar } from '@/components/game/RoomBar';
import { PanelFrame } from '@/components/game/Panel';
import { Tour } from '@/components/game/Tour';
import { T } from '@/components/ui/kit';
const TABS = [['/home', 'hoje', 'checkbox-outline'], ['/boss', 'chefe', 'flash-outline'], ['/shop', 'loja', 'storefront-outline'], ['/profile', 'perfil', 'person-outline']] as const;
export default function App() {
  const save = useSave(), path = usePathname(), { wide, tabs } = useLayout(); if (!save) return <Redirect href="/start" />;
  const nav = <View accessibilityRole="tablist" style={[{ flexDirection: 'row' }, wide ? { borderBottomWidth: 1.5, borderBottomColor: theme.line } : { position: 'absolute', left: 0, right: 0, bottom: 0, height: tabs, backgroundColor: theme.bg, borderTopWidth: 1.5, borderTopColor: theme.line }]}>
    {TABS.map(([to, label, icon]) => { const on = path === to || (to === '/profile' && path === '/hero'); return <Pressable key={to} nativeID={to === '/shop' ? 'tour-shop' : to === '/profile' ? 'tour-hero' : undefined} accessibilityRole="tab" aria-selected={on} onPress={() => router.navigate(to)} style={s => [{ flex: 1, height: wide ? 66 : tabs - 2, alignItems: 'center', justifyContent: 'center', gap: 3, backgroundColor: on ? theme.raise : (s as { hovered?: boolean }).hovered ? theme.lineSoft : 'transparent', borderBottomWidth: wide ? 3 : 0, borderTopWidth: wide ? 0 : 3, borderColor: on ? theme.green : 'transparent' }, transition('background-color', 120)] as StyleProp<ViewStyle>}><Ionicons name={icon} size={20} color={on ? theme.green : theme.muted} /><T size={12} bold={on} tone={on ? 'ink' : 'muted'}>{label}</T></Pressable>; })}</View>;
  return <View pointerEvents="box-none" style={{ flex: 1 }}><Hud save={save} />{path === '/home' && <RoomBar save={save} />}<PanelFrame top={wide ? nav : undefined}><Slot /></PanelFrame>{!wide && nav}{!save.tour && path === '/home' && <Tour />}</View>;
}
