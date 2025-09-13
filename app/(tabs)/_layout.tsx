import { Tabs, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../src/constants/Colors';
import { Platform, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  // 안드로이드는 기본 10, iOS는 bottom inset 사용 (최소 20)
  const tabBarPaddingBottom = Platform.OS === 'ios'
    ? Math.max(insets.bottom, 20)
    : Math.max(insets.bottom, 10);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.tabBar.active,
        tabBarInactiveTintColor: Colors.tabBar.inactive,
        tabBarStyle: {
          backgroundColor: Colors.tabBar.background,
          borderTopWidth: 1,
          borderTopColor: Colors.border,
          paddingBottom: tabBarPaddingBottom,
          paddingTop: 10,
          height: Platform.OS === 'ios' ? 65 + tabBarPaddingBottom : 55 + tabBarPaddingBottom,
        },
        headerStyle: {
          backgroundColor: Colors.primary,
        },
        headerTintColor: Colors.text.white,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'BYOU',
          tabBarLabel: '홈',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
          headerRight: () => (
            __DEV__ ? (
              <TouchableOpacity
                onPress={() => router.push('/api-test')}
                style={{ marginRight: 16 }}
              >
                <Ionicons name="settings-outline" size={24} color={Colors.text.white} />
              </TouchableOpacity>
            ) : null
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: '주문하기',
          tabBarLabel: '주문',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: '내정보',
          tabBarLabel: '내정보',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}