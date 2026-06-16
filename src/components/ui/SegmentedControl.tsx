import { Pressable, View } from 'react-native';

import { cn } from '@/utils/cn';

import { Text } from './Text';

type Option<T extends string> = { value: T; label: string };

type SegmentedControlProps<T extends string> = {
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
  className?: string;
};

export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
  className,
}: SegmentedControlProps<T>) {
  return (
    <View className={cn('flex-row rounded-full bg-surface-muted p-1', className)}>
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            className={cn(
              'h-9 flex-1 items-center justify-center rounded-full',
              selected && 'bg-surface',
            )}
          >
            <Text
              variant="bodyMedium"
              className={selected ? 'text-ocean-800' : 'text-surface-ink-muted'}
            >
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
