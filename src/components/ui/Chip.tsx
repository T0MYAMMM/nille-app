import { Pressable, type PressableProps } from 'react-native';

import { cn } from '@/utils/cn';

import { Text } from './Text';

type ChipProps = Omit<PressableProps, 'children'> & {
  label: string;
  selected?: boolean;
  className?: string;
};

export function Chip({ label, selected = false, className, ...rest }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      className={cn(
        'h-9 items-center justify-center rounded-full border px-4',
        selected
          ? 'border-ocean-700 bg-ocean-700'
          : 'border-surface-subtle bg-surface-muted active:bg-surface-subtle',
        className,
      )}
      {...rest}
    >
      <Text
        variant="caption"
        className={selected ? 'text-white' : 'text-surface-ink'}
      >
        {label}
      </Text>
    </Pressable>
  );
}
