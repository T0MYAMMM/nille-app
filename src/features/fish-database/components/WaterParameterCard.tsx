import { View } from 'react-native';

import { Text } from '@/components/ui/Text';
import { formatPhRange, formatTempRange } from '@/helpers/format';
import type { WaterParameters } from '@/types';

type WaterParameterCardProps = {
  params: WaterParameters;
};

export function WaterParameterCard({ params }: WaterParameterCardProps) {
  return (
    <View className="flex-row gap-3">
      <Metric label="pH" value={formatPhRange(params)} />
      <Metric label="Temperature" value={formatTempRange(params)} />
      {params.hardnessMinDkh !== undefined && params.hardnessMaxDkh !== undefined && (
        <Metric label="Hardness" value={`${params.hardnessMinDkh}–${params.hardnessMaxDkh} dKH`} />
      )}
    </View>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-1 rounded-xl2 border border-surface-subtle bg-surface px-4 py-3">
      <Text variant="overline" className="text-surface-ink-muted">
        {label}
      </Text>
      <Text variant="title" className="mt-1 text-ocean-800">
        {value}
      </Text>
    </View>
  );
}
