import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { formatPhRange, formatTempRange } from '@/helpers/format';
import type { FishSpecies } from '@/types';

type FishCardProps = {
  species: FishSpecies;
};

const PLACEHOLDER_BLURHASH = 'L9AB:s00WB00xu00ay00~q00of00';

export function FishCard({ species }: FishCardProps) {
  return (
    <Link href={{ pathname: '/fish/[id]', params: { id: species.id } }} asChild>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${species.commonName} details`}
        className="mb-3 overflow-hidden rounded-xl2 border border-surface-subtle bg-surface active:opacity-90"
      >
        <View className="flex-row">
          <Image
            source={species.imageUrl ? { uri: species.imageUrl } : undefined}
            placeholder={PLACEHOLDER_BLURHASH}
            contentFit="cover"
            transition={200}
            style={{ width: 96, height: 96 }}
          />
          <View className="flex-1 justify-between px-4 py-3">
            <View>
              <Text variant="bodyMedium" className="text-surface-ink" numberOfLines={1}>
                {species.commonName}
              </Text>
              <Text
                variant="caption"
                className="mt-0.5 text-surface-ink-muted"
                numberOfLines={1}
              >
                {species.scientificName}
              </Text>
            </View>
            <View className="flex-row gap-2">
              <Text variant="caption" className="text-ocean-700">
                pH {formatPhRange(species.waterParameters)}
              </Text>
              <Text variant="caption" className="text-surface-ink-muted">
                ·
              </Text>
              <Text variant="caption" className="text-ocean-700">
                {formatTempRange(species.waterParameters)}
              </Text>
            </View>
          </View>
        </View>
      </Pressable>
    </Link>
  );
}
