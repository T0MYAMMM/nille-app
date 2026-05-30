import { FlashList } from '@shopify/flash-list';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useDeferredValue, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { SearchInput } from '@/components/ui/SearchInput';
import { Text } from '@/components/ui/Text';
import { useFishList } from '@/features/fish-database';
import { useAddResident, useTank } from '@/features/tanks';
import { evaluateSpeciesForTank } from '@/helpers/fishCompatibility';
import { colors } from '@/theme';

export default function AddResidentScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const { data: tank } = useTank(id);
  const { data: species = [], isLoading } = useFishList({
    query: deferredQuery || undefined,
    waterType: tank?.waterType,
  });
  const addResident = useAddResident(id ?? '');

  const sorted = useMemo(() => {
    if (!tank) return species;
    return [...species].sort((a, b) => {
      const aScore = evaluateSpeciesForTank(a, tank).score;
      const bScore = evaluateSpeciesForTank(b, tank).score;
      return bScore - aScore;
    });
  }, [species, tank]);

  return (
    <View className="flex-1 bg-surface">
      <View className="gap-3 px-5 py-4">
        <SearchInput
          placeholder="Search species…"
          value={query}
          onChangeText={setQuery}
        />
        {tank && (
          <Text variant="caption" className="text-surface-ink-muted">
            Ranked by compatibility with {tank.name}.
          </Text>
        )}
      </View>

      <FlashList
        data={sorted}
        keyExtractor={(s) => s.id}
        estimatedItemSize={84}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
        ListEmptyComponent={
          isLoading ? (
            <View className="items-center py-12">
              <ActivityIndicator color={colors.ocean[700]} />
            </View>
          ) : (
            <View className="items-center py-12">
              <Text variant="body" className="text-surface-ink-muted">
                No species match.
              </Text>
            </View>
          )
        }
        renderItem={({ item }) => {
          const verdict = tank ? evaluateSpeciesForTank(item, tank).verdict : 'compatible';
          const verdictColor =
            verdict === 'compatible'
              ? 'text-mangrove-500'
              : verdict === 'caution'
                ? 'text-sand-500'
                : 'text-reef-600';
          return (
            <Pressable
              accessibilityRole="button"
              onPress={async () => {
                if (!id) return;
                await addResident.mutateAsync({ tankId: id, speciesId: item.id });
                router.back();
              }}
              className="mb-3 flex-row items-center gap-3 rounded-xl2 border border-surface-subtle bg-surface px-3 py-2 active:opacity-90"
            >
              <View className="h-14 w-14 overflow-hidden rounded-xl bg-ocean-50">
                <Image
                  source={item.imageUrl ? { uri: item.imageUrl } : undefined}
                  contentFit="cover"
                  style={{ width: '100%', height: '100%' }}
                />
              </View>
              <View className="flex-1">
                <Text variant="bodyMedium" className="text-surface-ink" numberOfLines={1}>
                  {item.commonName}
                </Text>
                <Text variant="caption" className="text-surface-ink-muted" numberOfLines={1}>
                  {item.scientificName}
                </Text>
              </View>
              <Text variant="caption" className={verdictColor}>
                {verdict}
              </Text>
            </Pressable>
          );
        }}
      />
    </View>
  );
}
