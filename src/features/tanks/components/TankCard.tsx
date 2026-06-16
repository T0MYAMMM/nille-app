import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { MotiView } from 'moti';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { formatTankSize } from '@/helpers/format';
import { colors } from '@/theme';
import type { Tank } from '@/types';

type TankCardProps = {
  tank: Tank;
  index?: number;
};

const WATER_LABEL: Record<Tank['waterType'], string> = {
  freshwater: 'Freshwater',
  brackish: 'Brackish',
  saltwater: 'Saltwater',
};

export function TankCard({ tank, index = 0 }: TankCardProps) {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 10 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 280, delay: Math.min(index, 6) * 32 }}
    >
    <Link href={{ pathname: '/tanks/[id]', params: { id: tank.id } }} asChild>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${tank.name}, ${tank.waterType}, ${formatTankSize(tank.capacityLiters)}`}
        accessibilityHint="Opens tank details"
        className="mb-3 overflow-hidden rounded-xl2 border border-surface-subtle bg-surface active:opacity-90"
      >
        <View className="h-32 w-full bg-ocean-100">
          {tank.imageUrl ? (
            <Image
              source={{ uri: tank.imageUrl }}
              contentFit="cover"
              transition={200}
              style={{ width: '100%', height: '100%' }}
            />
          ) : (
            <View className="h-full w-full items-center justify-center">
              <Ionicons name="water" size={36} color={colors.ocean[400]} />
            </View>
          )}
        </View>
        <View className="gap-1 px-4 py-3">
          <Text variant="title" className="text-ocean-800" numberOfLines={1}>
            {tank.name}
          </Text>
          <View className="flex-row gap-2">
            <Text variant="caption" className="text-surface-ink-muted">
              {WATER_LABEL[tank.waterType]}
            </Text>
            <Text variant="caption" className="text-surface-ink-muted">
              ·
            </Text>
            <Text variant="caption" className="text-surface-ink-muted">
              {formatTankSize(tank.capacityLiters)}
            </Text>
          </View>
        </View>
      </Pressable>
    </Link>
    </MotiView>
  );
}
