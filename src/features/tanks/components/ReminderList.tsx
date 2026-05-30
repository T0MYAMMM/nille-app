import { Ionicons } from '@expo/vector-icons';
import { Pressable, Switch, View } from 'react-native';

import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Text } from '@/components/ui/Text';
import { formatRelativeDays } from '@/helpers/format';
import { colors } from '@/theme';
import type { Reminder, ReminderKind } from '@/types';

const KIND_ICON: Record<ReminderKind, keyof typeof Ionicons.glyphMap> = {
  feeding: 'restaurant-outline',
  'water-change': 'water-outline',
  'water-test': 'flask-outline',
  medication: 'medkit-outline',
};

type Props = {
  reminders: Reminder[];
  onToggle: (id: string, enabled: boolean) => void;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
};

export function ReminderList({ reminders, onToggle, onComplete, onDelete }: Props) {
  if (reminders.length === 0) {
    return (
      <EmptyState
        title="No reminders set"
        description="Schedule recurring tasks like feedings or water changes."
      />
    );
  }

  return (
    <View className="gap-3">
      {reminders.map((r) => (
        <Card key={r.id} variant="plain">
          <View className="flex-row items-center justify-between">
            <View className="flex-1 flex-row items-center gap-3">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-ocean-50">
                <Ionicons name={KIND_ICON[r.kind]} size={20} color={colors.ocean[700]} />
              </View>
              <View className="flex-1">
                <Text variant="bodyMedium" className="text-surface-ink">
                  {r.title}
                </Text>
                <Text variant="caption" className="text-surface-ink-muted">
                  Every {r.cadenceHours}h · next {formatRelativeDays(r.nextDueAt)}
                </Text>
              </View>
            </View>
            <Switch
              value={r.enabled}
              onValueChange={(value) => onToggle(r.id, value)}
              trackColor={{ true: colors.ocean[400], false: colors.surface.subtle }}
              thumbColor={colors.surface.DEFAULT}
            />
          </View>
          <View className="mt-3 flex-row gap-2">
            <Pressable
              accessibilityRole="button"
              onPress={() => onComplete(r.id)}
              className="flex-1 items-center rounded-full bg-ocean-700 py-2 active:bg-ocean-800"
            >
              <Text variant="caption" className="text-white">
                Mark done
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => onDelete(r.id)}
              className="items-center rounded-full bg-surface-muted px-4 py-2 active:bg-surface-subtle"
            >
              <Text variant="caption" className="text-reef-600">
                Delete
              </Text>
            </Pressable>
          </View>
        </Card>
      ))}
    </View>
  );
}
