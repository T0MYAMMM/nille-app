import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Text } from './Text';

type EmptyStateProps = {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
};

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <View className="items-center justify-center px-6 py-12">
      {icon && <View className="mb-4">{icon}</View>}
      <Text variant="title" className="text-center text-surface-ink">
        {title}
      </Text>
      {description && (
        <Text variant="body" className="mt-2 text-center text-surface-ink-muted">
          {description}
        </Text>
      )}
      {action && <View className="mt-5">{action}</View>}
    </View>
  );
}
