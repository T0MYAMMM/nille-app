import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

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

export function UpcomingTaskCard({ reminder }: { reminder: Reminder }) {
  const dueMs = new Date(reminder.nextDueAt).getTime();
  const overdue = dueMs < Date.now();
  return (
    <Link
      href={{ pathname: '/tanks/[id]', params: { id: reminder.tankId } }}
      asChild
    >
      <Pressable
        accessibilityRole="button"
        className="mb-3 flex-row items-center gap-3 rounded-xl2 border border-surface-subtle bg-surface px-4 py-3 active:opacity-90"
      >
        <View
          className={`h-10 w-10 items-center justify-center rounded-full ${overdue ? 'bg-reef-50' : 'bg-ocean-50'}`}
        >
          <Ionicons
            name={KIND_ICON[reminder.kind]}
            size={20}
            color={overdue ? colors.reef[500] : colors.ocean[700]}
          />
        </View>
        <View className="flex-1">
          <Text variant="bodyMedium" className="text-surface-ink" numberOfLines={1}>
            {reminder.title}
          </Text>
          <Text
            variant="caption"
            className={overdue ? 'text-reef-600' : 'text-surface-ink-muted'}
          >
            {overdue ? `Overdue · ${formatRelativeDays(reminder.nextDueAt)}` : `Due ${formatRelativeDays(reminder.nextDueAt)}`}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.surface.inkMuted} />
      </Pressable>
    </Link>
  );
}
