import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import { useCreateReminder } from '@/features/tanks';
import {
  reminderFormSchema,
  type ReminderFormValues,
} from '@/features/tanks/data/validation';
import { ensureNotificationPermissions, scheduleReminder } from '@/lib/notifications';
import type { ReminderKind } from '@/types';

const KIND_OPTIONS: { value: ReminderKind; label: string }[] = [
  { value: 'feeding', label: 'Feed' },
  { value: 'water-change', label: 'Change' },
  { value: 'water-test', label: 'Test' },
  { value: 'medication', label: 'Meds' },
];

export default function AddReminderScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const createReminder = useCreateReminder(id ?? '');

  const [kind, setKind] = useState<ReminderKind>('feeding');
  const [title, setTitle] = useState('');
  const [cadence, setCadence] = useState('24');
  const [errors, setErrors] = useState<Partial<Record<keyof ReminderFormValues, string>>>(
    {},
  );

  async function handleSubmit() {
    if (!id) return;
    const cadenceHours = Number(cadence);
    const nextDueAt = new Date(Date.now() + cadenceHours * 60 * 60 * 1000).toISOString();
    const parsed = reminderFormSchema.safeParse({ kind, title, cadenceHours, nextDueAt });
    if (!parsed.success) {
      const next: Partial<Record<keyof ReminderFormValues, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ReminderFormValues | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    const reminder = await createReminder.mutateAsync({ tankId: id, ...parsed.data });
    if (await ensureNotificationPermissions()) {
      await scheduleReminder(reminder).catch(() => undefined);
    }
    router.back();
  }

  return (
    <ScrollView className="flex-1 bg-surface" contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <View className="gap-4">
        <View className="gap-1.5">
          <Text variant="overline" className="text-surface-ink-muted">
            Type
          </Text>
          <SegmentedControl<ReminderKind>
            value={kind}
            onChange={setKind}
            options={KIND_OPTIONS}
          />
        </View>
        <TextField
          label="Title"
          value={title}
          onChangeText={setTitle}
          error={errors.title}
          placeholder="Morning feeding"
        />
        <TextField
          label="Every (hours)"
          value={cadence}
          onChangeText={setCadence}
          error={errors.cadenceHours}
          placeholder="24"
          keyboardType="number-pad"
        />
        <Button
          label={createReminder.isPending ? 'Saving…' : 'Create reminder'}
          onPress={handleSubmit}
          disabled={createReminder.isPending}
        />
      </View>
    </ScrollView>
  );
}
