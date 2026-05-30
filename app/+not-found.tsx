import { Link, Stack } from 'expo-router';
import { View } from 'react-native';

import { Text } from '@/components/ui/Text';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Not Found' }} />
      <View className="flex-1 items-center justify-center bg-surface px-6">
        <Text variant="display" className="text-ocean-800">
          Lost at sea
        </Text>
        <Text variant="body" className="mt-2 text-center text-surface-ink-muted">
          That route doesn&apos;t exist. Let&apos;s swim back home.
        </Text>
        <Link href="/" className="mt-6 rounded-full bg-ocean-700 px-6 py-3">
          <Text variant="button" className="text-white">
            Back to Dashboard
          </Text>
        </Link>
      </View>
    </>
  );
}
