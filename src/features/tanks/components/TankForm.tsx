import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import type { WaterType } from '@/types';

import { tankFormSchema, type TankFormValues } from '../data/validation';

type TankFormProps = {
  initialValues?: Partial<TankFormValues>;
  submitLabel: string;
  onSubmit: (values: TankFormValues) => void | Promise<void>;
  submitting?: boolean;
};

const today = () => new Date().toISOString().slice(0, 10);

export function TankForm({
  initialValues,
  submitLabel,
  onSubmit,
  submitting = false,
}: TankFormProps) {
  const [name, setName] = useState(initialValues?.name ?? '');
  const [capacity, setCapacity] = useState(
    initialValues?.capacityLiters?.toString() ?? '',
  );
  const [waterType, setWaterType] = useState<WaterType>(
    initialValues?.waterType ?? 'freshwater',
  );
  const [setupDate, setSetupDate] = useState(initialValues?.setupDate ?? today());
  const [notes, setNotes] = useState(initialValues?.notes ?? '');
  const [errors, setErrors] = useState<Partial<Record<keyof TankFormValues, string>>>({});

  async function handleSubmit() {
    const parsed = tankFormSchema.safeParse({
      name,
      capacityLiters: Number(capacity),
      waterType,
      setupDate,
      notes: notes || undefined,
    });
    if (!parsed.success) {
      const next: Partial<Record<keyof TankFormValues, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof TankFormValues | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    await onSubmit(parsed.data);
  }

  return (
    <View className="gap-4">
      <TextField
        label="Name"
        value={name}
        onChangeText={setName}
        error={errors.name}
        placeholder="Living-room reef"
        autoCapitalize="words"
      />
      <TextField
        label="Capacity (liters)"
        value={capacity}
        onChangeText={setCapacity}
        error={errors.capacityLiters}
        placeholder="120"
        keyboardType="decimal-pad"
      />
      <View className="gap-1.5">
        <Text variant="overline" className="text-surface-ink-muted">
          Water type
        </Text>
        <SegmentedControl<WaterType>
          value={waterType}
          onChange={setWaterType}
          options={[
            { value: 'freshwater', label: 'Fresh' },
            { value: 'brackish', label: 'Brackish' },
            { value: 'saltwater', label: 'Salt' },
          ]}
        />
      </View>
      <TextField
        label="Setup date"
        value={setupDate}
        onChangeText={setSetupDate}
        error={errors.setupDate}
        placeholder="YYYY-MM-DD"
        autoCapitalize="none"
      />
      <TextField
        label="Notes"
        value={notes}
        onChangeText={setNotes}
        error={errors.notes}
        placeholder="Anything to remember"
        multiline
      />
      <Button
        label={submitting ? 'Saving…' : submitLabel}
        onPress={handleSubmit}
        disabled={submitting}
      />
    </View>
  );
}
