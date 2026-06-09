import { View } from 'react-native';
import { useAuth } from '@/lib/auth/AuthContext';
import { Button } from '@/components/ui/Button';
import { PixelText } from '@/components/ui/PixelText';

export default function HomeScreen() {
  const { signOut } = useAuth();

  return (
    <View style={{ flex: 1, backgroundColor: '#1a1a2e', alignItems: 'center', justifyContent: 'center', gap: 32, paddingHorizontal: 24 }}>
      <PixelText size="lg" style={{ color: '#ffd700' }}>DEV QUEST</PixelText>
      <PixelText size="xs" style={{ color: '#00ff88', textAlign: 'center', lineHeight: 20 }}>
        PLANO 2: CORE LOOP{'\n'}EM CONSTRUCAO...
      </PixelText>
      <Button label="SAIR" variant="secondary" onPress={signOut} />
    </View>
  );
}
