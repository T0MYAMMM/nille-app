import { Ionicons } from '@expo/vector-icons';
import { FlashList } from '@shopify/flash-list';
import { Link } from 'expo-router';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/ui/EmptyState';
import { Text } from '@/components/ui/Text';
import { TankCard, useTanks } from '@/features/tanks';
import { colors } from '@/theme';

export default function MyTanksScreen() {
  const { data, isLoading, error } = useTanks();

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-surface">
      <View className="flex-row items-end justify-between px-5 pb-3 pt-4">
        <View>
          <Text variant="display" className="text-ocean-800">
            My Tanks
          </Text>
          <Text variant="body" className="mt-1 text-surface-ink-muted">
            Track water parameters, feedings, and residents.
          </Text>
        </View>
        <Link href="/tanks/new" asChild>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add tank"
            className="h-11 w-11 items-center justify-center rounded-full bg-ocean-700 active:bg-ocean-800"
          >
            <Ionicons name="add" size={22} color="white" />
          </Pressable>
        </Link>
      </View>

      <FlashList
        data={data ?? []}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => <TankCard tank={item} index={index} />}
        estimatedItemSize={180}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 40 }}
        ListEmptyComponent={
          isLoading ? (
            <View className="items-center py-16">
              <ActivityIndicator color={colors.ocean[700]} />
            </View>
          ) : error ? (
            <EmptyState
              title="Couldn't load tanks"
              description={error instanceof Error ? error.message : 'Try again later.'}
            />
          ) : (
            <EmptyState
              title="No tanks yet"
              description="Add your first aquarium to track its water, residents, and reminders."
              action={
                <Link href="/tanks/new" asChild>
                  <Pressable
                    accessibilityRole="button"
                    className="rounded-full bg-ocean-700 px-6 py-3 active:bg-ocean-800"
                  >
                    <Text variant="button" className="text-white">
                      Add a tank
                    </Text>
                  </Pressable>
                </Link>
              }
            />
          )
        }
      />
    </SafeAreaView>
  );
}
