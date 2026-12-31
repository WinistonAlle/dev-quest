import { useEffect, useRef, type ReactNode } from 'react';
import { Animated, Easing, Pressable, Text, TextInput, View, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from 'react-native';
import { DIFF_COLOR, notch, theme, transition } from '@/lib/ui/theme';
import { DIFF } from '@/lib/core/catalog';
import type { Difficulty } from '@/lib/core/types';

type Tone = 'ink' | 'text' | 'muted' | 'faint' | 'green' | 'gold' | 'red' | 'cyan';
export function T({ size = 14, tone = 'text', bold, style, ...p }: TextProps & { size?: number; tone?: Tone; bold?: boolean }) { return <Text {...p} style={[{ fontFamily: bold ? theme.monoBold : theme.mono, fontSize: size, lineHeight: Math.round(size * 1.5), color: theme[tone] }, style]} />; }
/** Fonte de pixel: só fica nítida em múltiplos de 8, então o tamanho é 8, 16, 24… */
export function Px({ size = 16, color = theme.ink, style, ...p }: TextProps & { size?: number; color?: string }) { return <Text {...p} style={[{ fontFamily: theme.pixel, fontSize: Math.max(8, Math.round(size / 8) * 8), lineHeight: Math.max(8, Math.round(size / 8) * 8) * 1.5, color }, style]} />; }

/** Caixa de cantos em degraus com fio de 1px: duas camadas recortadas. */
export function Box({ children, line = theme.line, fill = theme.panel, n = 4, style, inner, ...p }: { children?: ReactNode; line?: string; fill?: string; n?: number; style?: StyleProp<ViewStyle>; inner?: StyleProp<ViewStyle>; nativeID?: string }) {
  return <View {...p} style={[{ backgroundColor: line, padding: 1.5 }, notch(n), transition('background-color'), style]}><View style={[{ backgroundColor: fill, flexGrow: 1, flexShrink: 1 }, notch(n), transition('background-color'), inner]}>{children}</View></View>;
}
export function Btn({ label, onPress, kind = 'primary', disabled, small, style, ...p }: { label: string; onPress: () => void; kind?: 'primary' | 'gold' | 'ghost' | 'danger'; disabled?: boolean; small?: boolean; style?: StyleProp<ViewStyle>; accessibilityLabel?: string; nativeID?: string }) {
  const solid = kind === 'primary' ? theme.green : kind === 'gold' ? theme.gold : null; const fg = disabled ? theme.faint : solid ? theme.greenInk : kind === 'danger' ? theme.red : theme.ink;
  return <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} {...p} style={s => { const { pressed, hovered } = s as { pressed: boolean; hovered?: boolean }; return [{ backgroundColor: disabled ? theme.raise : solid ? (hovered ? '#ffffff' : solid) : hovered ? theme.line : theme.raise, paddingHorizontal: small ? 14 : 20, minHeight: small ? 38 : 48, alignItems: 'center', justifyContent: 'center', transform: [{ translateY: pressed ? 2 : 0 }] }, notch(small ? 3 : 4), transition('background-color, transform', 120), style] as StyleProp<ViewStyle>; }}><T size={small ? 13 : 14} bold style={{ color: fg, textAlign: 'center' }}>{label}</T></Pressable>;
}
export function Chip({ label, on, color = theme.green, onPress }: { label: string; on: boolean; color?: string; onPress: () => void }) {
  return <Pressable accessibilityRole="radio" accessibilityState={{ checked: on }} aria-checked={on} onPress={onPress} style={s => [{ backgroundColor: on ? color : (s as { hovered?: boolean }).hovered ? theme.line : theme.raise, paddingHorizontal: 12, minHeight: 36, justifyContent: 'center' }, notch(2), transition('background-color', 120)] as StyleProp<ViewStyle>}><T size={13} bold={on} style={{ color: on ? theme.greenInk : theme.muted }}>{label}</T></Pressable>;
}
export const DiffPicker = ({ value, onChange }: { value: Difficulty; onChange: (d: Difficulty) => void }) => <View accessibilityRole="radiogroup" aria-label="Dificuldade" style={{ flexDirection: 'row', gap: 6 }}>{(['easy', 'medium', 'hard'] as const).map(d => <Chip key={d} label={DIFF[d].label} color={DIFF_COLOR[d]} on={value === d} onPress={() => onChange(d)} />)}</View>;

/** Barra segmentada, como vida de jogo antigo. */
export function Bar({ value, max, color, blocks = 20, h = 10, delay = 0, label }: { value: number; max: number; color: string; blocks?: number; h?: number; delay?: number; label: string }) {
  const f = max ? Math.max(0, Math.min(1, value / max)) : 0;
  return <View accessibilityRole="progressbar" aria-label={label} aria-valuenow={Math.round(f * 100)} style={{ flexDirection: 'row', gap: 2, height: h }}>{Array.from({ length: blocks }, (_, i) => <View key={i} style={[{ flex: 1, backgroundColor: (i + 0.5) / blocks < f || (i === 0 && value > 0) ? color : theme.lineSoft }, transition('background-color', 180, delay + (blocks - i) * 8)]} />)}</View>;
}
export function Field({ style, ...p }: React.ComponentProps<typeof TextInput>) { return <TextInput placeholderTextColor={theme.faint} {...p} style={[{ fontFamily: theme.mono, fontSize: 16, color: theme.ink, backgroundColor: theme.field, paddingHorizontal: 14, minHeight: 46, minWidth: 0 } as TextStyle, notch(3) as TextStyle, style]} />; }
export function Rise({ children, delay = 0, style }: { children: ReactNode; delay?: number; style?: StyleProp<ViewStyle> }) { const v = useRef(new Animated.Value(0)).current; useEffect(() => { Animated.timing(v, { toValue: 1, duration: 320, delay, easing: Easing.bezier(0.05, 0.7, 0.1, 1), useNativeDriver: false }).start(); }, [v, delay]); return <Animated.View style={[{ opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) }] }, style]}>{children}</Animated.View>; }
export const H = ({ children, right }: { children: ReactNode; right?: ReactNode }) => <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 12, marginTop: 28 }}><T size={16} bold tone="ink" accessibilityRole="header">{children}</T>{right}</View>;
