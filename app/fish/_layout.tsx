import { Stack } from 'expo-router';

import { colors } from '@/theme';

export default function FishStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface.DEFAULT },
        headerTintColor: colors.ocean[800],
        headerTitleStyle: { fontFamily: 'Inter_600SemiBold' },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="[id]" options={{ title: '' }} />
    </Stack>
  );
}
