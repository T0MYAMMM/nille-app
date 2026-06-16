import { FlashList } from '@shopify/flash-list';
import { useDeferredValue, useMemo, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SearchInput } from '@/components/ui/SearchInput';
import { Text } from '@/components/ui/Text';
import { FishCard, FishFiltersBar, useFishList } from '@/features/fish-database';
import type { FishFilters } from '@/features/fish-database';
import { colors } from '@/theme';

export default function FishDatabaseScreen() {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<FishFilters>({});
  const deferredQuery = useDeferredValue(query);

  const mergedFilters = useMemo<FishFilters>(
    () => ({ ...filters, query: deferredQuery || undefined }),
    [filters, deferredQuery],
  );

  const { data, isLoading, error } = useFishList(mergedFilters);

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-surface">
      <View className="px-5 pb-3 pt-4">
        <Text variant="display" className="text-ocean-800">
          Fish Database
        </Text>
        <Text variant="body" className="mt-1 text-surface-ink-muted">
          A curated encyclopedia of ornamental species.
        </Text>
      </View>

      <View className="px-5 pb-4">
        <SearchInput
          placeholder="Search by name…"
          value={query}
          onChangeText={setQuery}
        />
      </View>

      <View className="px-5 pb-3">
        <FishFiltersBar filters={filters} onChange={setFilters} />
      </View>

      <FlashList
        data={data ?? []}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => <FishCard species={item} index={index} />}
        estimatedItemSize={108}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32 }}
        ListEmptyComponent={
          <EmptyState
            isLoading={isLoading}
            errorMessage={error instanceof Error ? error.message : undefined}
          />
        }
      />
    </SafeAreaView>
  );
}

function EmptyState({
  isLoading,
  errorMessage,
}: {
  isLoading: boolean;
  errorMessage?: string;
}) {
  if (isLoading) {
    return (
      <View className="items-center py-12">
        <ActivityIndicator color={colors.ocean[700]} />
      </View>
    );
  }
  if (errorMessage) {
    return (
      <View className="items-center py-12">
        <Text variant="body" className="text-reef-600">
          {errorMessage}
        </Text>
      </View>
    );
  }
  return (
    <View className="items-center py-12">
      <Text variant="body" className="text-surface-ink-muted">
        No species match those filters.
      </Text>
    </View>
  );
}
