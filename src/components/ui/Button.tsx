import * as Haptics from 'expo-haptics';
import { forwardRef } from 'react';
import {
  Pressable,
  type PressableProps,
  View,
  type GestureResponderEvent,
} from 'react-native';

import { cn } from '@/utils/cn';

import { Text } from './Text';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

type ButtonProps = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: Variant;
  size?: Size;
  haptic?: boolean;
  className?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
};

const containerByVariant: Record<Variant, string> = {
  primary: 'bg-ocean-700 active:bg-ocean-800',
  secondary: 'bg-surface-muted active:bg-surface-subtle',
  ghost: 'bg-transparent active:bg-surface-muted',
};

const labelByVariant: Record<Variant, string> = {
  primary: 'text-white',
  secondary: 'text-ocean-800',
  ghost: 'text-ocean-700',
};

const sizeByContainer: Record<Size, string> = {
  sm: 'h-9 px-4 rounded-full',
  md: 'h-11 px-5 rounded-full',
  lg: 'h-14 px-6 rounded-full',
};

export const Button = forwardRef<View, ButtonProps>(
  (
    {
      label,
      variant = 'primary',
      size = 'md',
      haptic = true,
      className,
      leading,
      trailing,
      onPress,
      ...rest
    },
    ref,
  ) => {
    const handlePress = (event: GestureResponderEvent) => {
      if (haptic) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => undefined);
      }
      onPress?.(event);
    };
    return (
      <Pressable
        ref={ref}
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={handlePress}
        className={cn(
          'flex-row items-center justify-center gap-2',
          containerByVariant[variant],
          sizeByContainer[size],
          className,
        )}
        {...rest}
      >
        {leading}
        <Text variant="button" className={labelByVariant[variant]}>
          {label}
        </Text>
        {trailing}
      </Pressable>
    );
  },
);

Button.displayName = 'Button';
