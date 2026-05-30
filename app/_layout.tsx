import '../global.css';

import { useFonts } from 'expo-font';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans';
import { Stack, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Text } from '@/components/ui/Text';
import { useAuthListener } from '@/hooks/useAuthListener';
import { useSeedFishDatabase } from '@/hooks/useSeedFishDatabase';
import { useDbMigrations } from '@/lib/db';
import { QueryProvider } from '@/lib/query/QueryProvider';
import { useSessionStore } from '@/stores';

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
  const seed = useSeedFishDatabase(dbReady);
  useAuthListener();

  const fontsResolved = fontsLoaded || fontError !== null;
  const dbResolved = dbReady || dbError !== undefined;
  const seedResolved = seed.state === 'ready' || seed.state === 'failed';
  const bootReady = fontsResolved && dbResolved && (!dbReady || seedResolved);

  useEffect(() => {
    if (bootReady) {
      SplashScreen.hideAsync();
    }
  }, [bootReady]);

  if (!bootReady) {
    return null;
  }

  if (dbError) {
    return <FatalError title="Database initialization failed" message={dbError.message} />;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryProvider>
          <StatusBar style="auto" />
          <AuthGate />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="fish" />
            <Stack.Screen name="tanks" />
            <Stack.Screen name="+not-found" />
          </Stack>
        </QueryProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function AuthGate() {
  const status = useSessionStore((s) => s.status);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unknown') return;
    const inAuthGroup = segments[0] === '(auth)';
    // Local-only mode: tolerate unauthenticated sessions; users only get
    // pushed to the auth flow if Firebase is configured AND they're not
    // already there. Re-enable strict gating by removing `__DEV__` here.
    if (status === 'unauthenticated' && !inAuthGroup && !__DEV__) {
      router.replace('/sign-in');
    } else if (status === 'authenticated' && inAuthGroup) {
      router.replace('/');
    }
  }, [status, segments, router]);

  return null;
}

function FatalError({ title, message }: { title: string; message: string }) {
  return (
    <View className="flex-1 items-center justify-center bg-surface px-6">
      <Text variant="title" className="text-reef-600">
        {title}
      </Text>
      <Text variant="body" className="mt-2 text-center text-surface-ink-muted">
        {message}
      </Text>
    </View>
  );
}
