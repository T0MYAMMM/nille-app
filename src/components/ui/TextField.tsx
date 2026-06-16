import { forwardRef } from 'react';
import { TextInput, type TextInputProps, View } from 'react-native';

import { colors } from '@/theme';
import { cn } from '@/utils/cn';

import { Text } from './Text';

type TextFieldProps = TextInputProps & {
  label?: string;
  error?: string;
  hint?: string;
  className?: string;
};

export const TextField = forwardRef<TextInput, TextFieldProps>(
  ({ label, error, hint, className, ...rest }, ref) => {
    return (
      <View className={cn('gap-1.5', className)}>
        {label && (
          <Text variant="overline" className="text-surface-ink-muted">
            {label}
          </Text>
        )}
        <View
          className={cn(
            'h-12 justify-center rounded-xl2 border bg-surface px-4',
            error ? 'border-reef-400' : 'border-surface-subtle',
          )}
        >
          <TextInput
            ref={ref}
            placeholderTextColor={colors.surface.inkMuted}
            className="text-surface-ink"
            style={{ fontFamily: 'Inter_400Regular', fontSize: 15 }}
            {...rest}
          />
        </View>
        {(error || hint) && (
          <Text
            variant="caption"
            className={error ? 'text-reef-600' : 'text-surface-ink-muted'}
          >
            {error ?? hint}
          </Text>
        )}
      </View>
    );
  },
);

TextField.displayName = 'TextField';
