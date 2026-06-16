import { View } from 'react-native';

import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Text } from '@/components/ui/Text';
import { formatRelativeDays } from '@/helpers/format';
import type { WaterTest } from '@/types';

type Props = { tests: WaterTest[] };

export function WaterTestList({ tests }: Props) {
  if (tests.length === 0) {
    return (
      <EmptyState
        title="No tests yet"
        description="Log pH, temperature, and nitrogen readings to track trends."
      />
    );
  }

  return (
    <View className="gap-3">
      {tests.map((t) => (
        <Card key={t.id} variant="plain">
          <Text variant="caption" className="text-surface-ink-muted">
            {formatRelativeDays(t.measuredAt)}
          </Text>
          <View className="mt-2 flex-row flex-wrap gap-x-5 gap-y-1">
            {t.ph !== undefined && <Metric label="pH" value={t.ph.toFixed(1)} />}
            {t.temperatureC !== undefined && (
              <Metric label="Temp" value={`${t.temperatureC}°C`} />
            )}
            {t.ammonia !== undefined && (
              <Metric label="NH₃" value={`${t.ammonia} ppm`} />
            )}
            {t.nitrite !== undefined && (
              <Metric label="NO₂" value={`${t.nitrite} ppm`} />
            )}
            {t.nitrate !== undefined && (
              <Metric label="NO₃" value={`${t.nitrate} ppm`} />
            )}
          </View>
          {t.notes && (
            <Text variant="body" className="mt-2 text-surface-ink-muted">
              {t.notes}
            </Text>
          )}
        </Card>
      ))}
    </View>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <View>
      <Text variant="overline" className="text-surface-ink-muted">
        {label}
      </Text>
      <Text variant="bodyMedium" className="text-ocean-800">
        {value}
      </Text>
    </View>
  );
}
