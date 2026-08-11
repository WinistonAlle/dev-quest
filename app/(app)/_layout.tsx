import { Tabs } from 'expo-router';
import { Redirect } from 'expo-router';
import { useAuth } from '@/lib/auth/AuthContext';
import { View, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLayout } from '@/lib/ui/layout';
import { theme } from '@/lib/ui/theme';

export default function AppLayout() {
  const { session, loading } = useAuth();
  const { isDesktop } = useLayout();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.bg }}>
        <ActivityIndicator color={theme.green} />
      </View>
    );
  }

  if (!session) {
    return <Redirect href="/(auth)/login" />;
  }

  // O fundo animado é montado na raiz (app/_layout.tsx), uma instância só.
  //
  // Aqui ele é ABAFADO. O campo de pontos foi desenhado para a landing, onde é
  // o protagonista e não disputa com nada. Atrás das telas do app — que são
  // densas, com listas, números e a cena — ele competia: o mesmo verde da cor
  // de ação piscando sob o conteúdo. Um véu deixa ele como textura de
  // profundidade, que é o papel dele aqui. A landing e as telas de auth
  // continuam recebendo o fundo em intensidade cheia.
  return (
    <View style={{ flex: 1 }}>
      <View
        pointerEvents="none"
        style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(9,10,18,0.62)' }}
      />
      <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: 'transparent' },
        // a barra respira mais e o rótulo sai da fonte pixel de 7px, que era
        // ilegível; no desktop ela fica mais alta porque não há gesto de home
        tabBarStyle: {
          backgroundColor: theme.headerBg,
          borderTopColor: theme.line,
          borderTopWidth: 1,
          height: isDesktop ? 68 : 64,
          paddingTop: 8,
          paddingBottom: isDesktop ? 12 : 8,
        },
        tabBarActiveTintColor: theme.green,
        tabBarInactiveTintColor: theme.faint,
        tabBarLabelStyle: {
          fontFamily: theme.mono,
          fontSize: 11,
          letterSpacing: 0.5,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'home',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="habits"
        options={{
          title: 'hábitos',
          tabBarIcon: ({ color }) => <Ionicons name="repeat" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="todos"
        options={{
          title: 'tarefas',
          tabBarIcon: ({ color }) => <Ionicons name="checkmark-done" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="shop"
        options={{
          title: 'loja',
          tabBarIcon: ({ color }) => <Ionicons name="cart-outline" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="achievements"
        options={{
          title: 'conquistas',
          tabBarIcon: ({ color }) => <Ionicons name="trophy-outline" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{ href: null }}
      />
      </Tabs>
    </View>
  );
}
