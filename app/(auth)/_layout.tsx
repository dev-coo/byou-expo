import { Stack } from 'expo-router';
import { Colors } from '../../src/constants/Colors';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.primary,
        },
        headerTintColor: Colors.text.white,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="login"
        options={{
          title: '로그인',
          headerBackTitle: '뒤로',
        }}
      />
    </Stack>
  );
}