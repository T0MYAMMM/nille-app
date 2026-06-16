import { Stack } from 'expo-router';

import { colors } from '@/theme';

export default function TanksStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface.DEFAULT },
        headerTintColor: colors.ocean[800],
        headerTitleStyle: { fontFamily: 'Inter_600SemiBold' },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="new" options={{ title: 'New tank', presentation: 'modal' }} />
      <Stack.Screen name="[id]/index" options={{ title: '' }} />
      <Stack.Screen name="[id]/edit" options={{ title: 'Edit tank', presentation: 'modal' }} />
      <Stack.Screen
        name="[id]/log-test"
        options={{ title: 'Log water test', presentation: 'modal' }}
      />
      <Stack.Screen
        name="[id]/add-resident"
        options={{ title: 'Add resident', presentation: 'modal' }}
      />
      <Stack.Screen
        name="[id]/add-reminder"
        options={{ title: 'New reminder', presentation: 'modal' }}
      />
    </Stack>
  );
}
