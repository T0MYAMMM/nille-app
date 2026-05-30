import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { formatTankSize } from '@/helpers/format';
import type { Tank } from '@/types';

export function TankStatusRow({ tank }: { tank: Tank }) {
  return (
    <Link href={{ pathname: '/tanks/[id]', params: { id: tank.id } }} asChild>
      <Pressable
        accessibilityRole="button"
        className="mr-3 w-44 rounded-xl2 border border-surface-subtle bg-surface p-4 active:opacity-90"
      >
        <Text variant="caption" className="text-surface-ink-muted">
          {tank.waterType}
        </Text>
        <Text variant="title" className="mt-1 text-ocean-800" numberOfLines={1}>
          {tank.name}
        </Text>
        <Text variant="caption" className="mt-1 text-surface-ink-muted">
          {formatTankSize(tank.capacityLiters)}
        </Text>
      </Pressable>
    </Link>
  );
}
