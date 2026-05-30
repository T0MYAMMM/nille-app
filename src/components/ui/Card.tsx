import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';

import { cn } from '@/utils/cn';

type CardProps = ViewProps & {
  children: ReactNode;
  variant?: 'plain' | 'muted' | 'accent';
  className?: string;
};

const variantClasses: Record<NonNullable<CardProps['variant']>, string> = {
  plain: 'bg-surface border border-surface-subtle',
  muted: 'bg-surface-muted',
  accent: 'bg-ocean-800',
};

export function Card({ children, variant = 'plain', className, ...rest }: CardProps) {
  return (
    <View
      className={cn('rounded-xl2 p-5', variantClasses[variant], className)}
      {...rest}
    >
      {children}
    </View>
  );
}
