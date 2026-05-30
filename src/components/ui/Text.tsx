import { forwardRef } from 'react';
import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { typography, type TypographyVariant } from '@/theme';

type TextProps = RNTextProps & {
  variant?: TypographyVariant;
  className?: string;
};

export const Text = forwardRef<RNText, TextProps>(
  ({ variant = 'body', style, className, ...rest }, ref) => {
    return (
      <RNText
        ref={ref}
        accessibilityRole="text"
        className={className}
        style={[typography[variant], style]}
        {...rest}
      />
    );
  },
);

Text.displayName = 'Text';
