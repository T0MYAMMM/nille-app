import '../global.css';

import { useFonts } from 'expo-font';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Text } from '@/components/ui/Text';
import { useDbMigrations } from '@/lib/db';
import { QueryProvider } from '@/lib/query/QueryProvider';
import { useAuthListener } from '@/hooks/useAuthListener';

SplashScreen.preventAutoHideAsync().catch(() => {
  /* splash may already be hidden; ignore */
});

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    PlusJakartaSans_700Bold,
  });

  const { success: dbReady, error: dbError } = useDbMigrations();
  useAuthListener();

  const bootReady = (fontsLoaded || fontError !== null) && (dbReady || dbError !== undefined);

  useEffect(() => {
    if (bootReady) {
      SplashScreen.hideAsync();
    }
  }, [bootReady]);

  if (!bootReady) {
    return null;
  }

  if (dbError) {
    return (
      <View className="flex-1 items-center justify-center bg-surface px-6">
        <Text variant="title" className="text-reef-600">
          Database initialization failed
        </Text>
        <Text variant="body" className="mt-2 text-center text-surface-ink-muted">
          {dbError.message}
        </Text>
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryProvider>
          <StatusBar style="auto" />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="+not-found" />
          </Stack>
        </QueryProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
