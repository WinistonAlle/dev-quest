import { Tabs } from 'expo-router';
import { Redirect } from 'expo-router';
import { useAuth } from '@/lib/auth/AuthContext';
import { View, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AppLayout() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#1a1a2e' }}>
        <ActivityIndicator color="#ffd700" />
      </View>
    );
  }

  if (!session) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#16213e',
          borderTopColor: '#0f3460',
          borderTopWidth: 2,
          height: 60,
        },
        tabBarActiveTintColor: '#ffd700',
        tabBarInactiveTintColor: '#888888',
        tabBarLabelStyle: {
          fontFamily: 'PressStart2P_400Regular',
          fontSize: 7,
          marginBottom: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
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
  );
}
