import { View } from 'react-native';

import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';

export default function FishDatabaseScreen() {
  return (
    <Screen>
      <View className="px-5 pb-2 pt-4">
        <Text variant="display" className="text-ocean-800">
          Fish Database
        </Text>
        <Text variant="body" className="mt-1 text-surface-ink-muted">
          A curated encyclopedia of ornamental species.
        </Text>
      </View>
      <View className="mx-5 mt-6 rounded-xl2 bg-surface-muted p-5">
        <Text variant="body" className="text-surface-ink-muted">
          Search and filters arrive in Phase 3.
        </Text>
      </View>
    </Screen>
  );
}
