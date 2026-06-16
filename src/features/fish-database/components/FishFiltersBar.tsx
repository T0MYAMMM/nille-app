import { ScrollView, View } from 'react-native';

import { Chip } from '@/components/ui/Chip';
import { Text } from '@/components/ui/Text';
import type { CareLevel, Temperament, WaterType } from '@/types';

import type { FishFilters } from '../repositories/types';

type Option<T extends string> = { value: T; label: string };

const WATER_TYPES: Option<WaterType>[] = [
  { value: 'freshwater', label: 'Freshwater' },
  { value: 'brackish', label: 'Brackish' },
  { value: 'saltwater', label: 'Saltwater' },
];

const CARE_LEVELS: Option<CareLevel>[] = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

const TEMPERAMENTS: Option<Temperament>[] = [
  { value: 'peaceful', label: 'Peaceful' },
  { value: 'semi-aggressive', label: 'Semi-aggressive' },
  { value: 'aggressive', label: 'Aggressive' },
];

type FishFiltersBarProps = {
  filters: FishFilters;
  onChange: (next: FishFilters) => void;
};

export function FishFiltersBar({ filters, onChange }: FishFiltersBarProps) {
  function toggle<K extends keyof FishFilters>(key: K, value: FishFilters[K]) {
    onChange({
      ...filters,
      [key]: filters[key] === value ? undefined : value,
    });
  }

  return (
    <View className="gap-3">
      <Section title="Water type">
        {WATER_TYPES.map((opt) => (
          <Chip
            key={opt.value}
            label={opt.label}
            selected={filters.waterType === opt.value}
            onPress={() => toggle('waterType', opt.value)}
          />
        ))}
      </Section>
      <Section title="Care level">
        {CARE_LEVELS.map((opt) => (
          <Chip
            key={opt.value}
            label={opt.label}
            selected={filters.careLevel === opt.value}
            onPress={() => toggle('careLevel', opt.value)}
          />
        ))}
      </Section>
      <Section title="Temperament">
        {TEMPERAMENTS.map((opt) => (
          <Chip
            key={opt.value}
            label={opt.label}
            selected={filters.temperament === opt.value}
            onPress={() => toggle('temperament', opt.value)}
          />
        ))}
      </Section>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="gap-2">
      <Text variant="overline" className="text-surface-ink-muted">
        {title}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8, paddingRight: 8 }}
      >
        {children}
      </ScrollView>
    </View>
  );
}
