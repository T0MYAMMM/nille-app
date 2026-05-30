import { View } from 'react-native';

import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';

export default function DashboardScreen() {
  return (
    <Screen>
      <View className="px-5 pb-2 pt-4">
        <Text variant="caption" className="text-surface-ink-muted">
          Selamat datang
        </Text>
        <Text variant="display" className="mt-1 text-ocean-800">
          Your reef, at a glance.
        </Text>
      </View>

      <View className="mx-5 mt-6 rounded-xl3 bg-ocean-800 p-6">
        <Text variant="caption" className="text-ocean-100">
          Today
        </Text>
        <Text variant="title" className="mt-2 text-white">
          No pending tasks
        </Text>
        <Text variant="body" className="mt-1 text-ocean-100">
          We&apos;ll surface feedings, water tests, and tank alerts here.
        </Text>
      </View>

      <View className="mx-5 mt-6 rounded-xl2 border border-surface-subtle bg-surface p-5">
        <Text variant="overline" className="text-surface-ink-muted">
          Tank status
        </Text>
        <Text variant="body" className="mt-2 text-surface-ink">
          Add your first aquarium to start tracking water parameters and inhabitants.
        </Text>
      </View>
    </Screen>
  );
}
