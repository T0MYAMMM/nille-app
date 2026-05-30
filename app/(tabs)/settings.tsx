import { View } from 'react-native';

import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';

export default function SettingsScreen() {
  return (
    <Screen>
      <View className="px-5 pb-2 pt-4">
        <Text variant="display" className="text-ocean-800">
          Settings
        </Text>
      </View>
      <View className="mx-5 mt-6 rounded-xl2 bg-surface-muted p-5">
        <Text variant="body" className="text-surface-ink-muted">
          Profile, notifications, and theme controls land in Phase 5.
        </Text>
      </View>
    </Screen>
  );
}
