import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { MotiView } from 'moti';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { formatPhRange, formatTempRange } from '@/helpers/format';
import type { FishSpecies } from '@/types';

type FishCardProps = {
  species: FishSpecies;
  index?: number;
};

const PLACEHOLDER_BLURHASH = 'L9AB:s00WB00xu00ay00~q00of00';

export function FishCard({ species, index = 0 }: FishCardProps) {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 10 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 260, delay: Math.min(index, 8) * 24 }}
    >
    <Link href={{ pathname: '/fish/[id]', params: { id: species.id } }} asChild>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${species.commonName}, ${species.scientificName}. Tap for details.`}
        accessibilityHint="Opens the species detail screen"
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
    </MotiView>
  );
}
