import { Image } from 'expo-image';
import { Pressable, View } from 'react-native';

import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Text } from '@/components/ui/Text';
import { useFishSpecies } from '@/features/fish-database';
import type { TankResident } from '@/types';

type Props = {
  residents: TankResident[];
  onRemove: (id: string) => void;
};

export function ResidentList({ residents, onRemove }: Props) {
  if (residents.length === 0) {
    return (
      <EmptyState
        title="No residents yet"
        description="Add fish from the encyclopedia to track your stocking."
      />
    );
  }
  return (
    <View className="gap-3">
      {residents.map((r) => (
        <ResidentRow key={r.id} resident={r} onRemove={onRemove} />
      ))}
    </View>
  );
}

function ResidentRow({
  resident,
  onRemove,
}: {
  resident: TankResident;
  onRemove: (id: string) => void;
}) {
  const { data: species } = useFishSpecies(resident.speciesId);
  return (
    <Card variant="plain" className="flex-row items-center gap-3">
      <View className="h-12 w-12 overflow-hidden rounded-full bg-ocean-50">
        <Image
          source={species?.imageUrl ? { uri: species.imageUrl } : undefined}
          contentFit="cover"
          style={{ width: '100%', height: '100%' }}
        />
      </View>
      <View className="flex-1">
        <Text variant="bodyMedium" className="text-surface-ink" numberOfLines={1}>
          {resident.nickname ?? species?.commonName ?? 'Unknown species'}
        </Text>
        <Text variant="caption" className="text-surface-ink-muted">
          ×{resident.count} · {species?.scientificName ?? '…'}
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() => onRemove(resident.id)}
        className="rounded-full bg-surface-muted px-3 py-1.5 active:bg-surface-subtle"
      >
        <Text variant="caption" className="text-reef-600">
          Remove
        </Text>
      </Pressable>
    </Card>
  );
}
