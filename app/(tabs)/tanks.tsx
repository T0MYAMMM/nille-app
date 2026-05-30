import { View } from 'react-native';

import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';

export default function MyTanksScreen() {
  return (
    <Screen>
      <View className="px-5 pb-2 pt-4">
        <Text variant="display" className="text-ocean-800">
          My Tanks
        </Text>
        <Text variant="body" className="mt-1 text-surface-ink-muted">
          Track water parameters, feedings, and inhabitants.
        </Text>
      </View>
      <View className="mx-5 mt-6 rounded-xl2 bg-surface-muted p-5">
        <Text variant="body" className="text-surface-ink-muted">
          Tank CRUD arrives in Phase 4.
        </Text>
      </View>
    </Screen>
  );
}
