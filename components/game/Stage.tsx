// No aplicativo nativo o quarto 3D ainda não roda (precisa de expo-gl).
import { View } from 'react-native';
import { theme } from '@/lib/ui/theme';
export function Stage() { return <View style={{ position: 'absolute', inset: 0, backgroundColor: theme.bg }} />; }
