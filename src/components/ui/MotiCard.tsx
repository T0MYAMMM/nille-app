import { MotiView } from 'moti';
import type { ReactNode } from 'react';
import type { ViewStyle } from 'react-native';

type MotiCardProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: ViewStyle;
};

export function MotiCard({ children, delay = 0, className, style }: MotiCardProps) {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 12 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 320, delay }}
      className={className}
      style={style}
    >
      {children}
    </MotiView>
  );
}
