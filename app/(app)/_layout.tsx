import { Tabs } from 'expo-router';
import { Redirect } from 'expo-router';
import { useAuth } from '@/lib/auth/AuthContext';
import { View, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TerminalBackground } from '@/components/ui/TerminalBackground';
import { theme } from '@/lib/ui/theme';

export default function AppLayout() {
  const { session, loading } = useAuth();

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

  // Fundo animado compartilhado por todas as tabs (atrás das telas transparentes).
  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <TerminalBackground />
      <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: 'transparent' },
        tabBarStyle: {
          backgroundColor: theme.panel,
          borderTopColor: theme.line,
          borderTopWidth: 2,
          height: 60,
        },
        tabBarActiveTintColor: theme.green,
        tabBarInactiveTintColor: theme.faint,
        tabBarLabelStyle: {
          fontFamily: 'PressStart2P_400Regular',
          fontSize: 7,
          marginBottom: 4,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'HOME',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="habits"
        options={{
          title: 'HABITS',
          tabBarIcon: ({ color }) => <Ionicons name="repeat" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="todos"
        options={{
          title: 'TASKS',
          tabBarIcon: ({ color }) => <Ionicons name="checkmark-done" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="shop"
        options={{
          title: 'LOJA',
          tabBarIcon: ({ color }) => <Ionicons name="cart-outline" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="achievements"
        options={{
          title: 'FEITOS',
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
