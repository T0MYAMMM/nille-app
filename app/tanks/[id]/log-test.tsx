import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { useCreateWaterTest } from '@/features/tanks';
import {
  waterTestFormSchema,
  type WaterTestFormValues,
} from '@/features/tanks/data/validation';

const todayIso = () => new Date().toISOString();

function asNumber(value: string): number | undefined {
  if (value.trim() === '') return undefined;
  const n = Number(value.replace(',', '.'));
  return Number.isFinite(n) ? n : undefined;
}

export default function LogWaterTestScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const createTest = useCreateWaterTest(id ?? '');

  const [measuredAt, setMeasuredAt] = useState(todayIso().slice(0, 10));
  const [ph, setPh] = useState('');
  const [temperatureC, setTemperatureC] = useState('');
  const [ammonia, setAmmonia] = useState('');
  const [nitrite, setNitrite] = useState('');
  const [nitrate, setNitrate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof WaterTestFormValues, string>>>(
    {},
  );

  async function handleSubmit() {
    if (!id) return;
    const parsed = waterTestFormSchema.safeParse({
      measuredAt: new Date(`${measuredAt}T12:00:00`).toISOString(),
      ph: asNumber(ph),
      temperatureC: asNumber(temperatureC),
      ammonia: asNumber(ammonia),
      nitrite: asNumber(nitrite),
      nitrate: asNumber(nitrate),
      notes: notes || undefined,
    });
    if (!parsed.success) {
      const next: Partial<Record<keyof WaterTestFormValues, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof WaterTestFormValues | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    await createTest.mutateAsync({ tankId: id, ...parsed.data });
    router.back();
  }

  return (
    <ScrollView className="flex-1 bg-surface" contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <View className="gap-4">
        <TextField
          label="Date"
          value={measuredAt}
          onChangeText={setMeasuredAt}
          error={errors.measuredAt}
          placeholder="YYYY-MM-DD"
          autoCapitalize="none"
        />
        <View className="flex-row gap-3">
          <TextField
            label="pH"
            value={ph}
            onChangeText={setPh}
            error={errors.ph}
            placeholder="7.2"
            keyboardType="decimal-pad"
            className="flex-1"
          />
          <TextField
            label="Temp (°C)"
            value={temperatureC}
            onChangeText={setTemperatureC}
            error={errors.temperatureC}
            placeholder="26"
            keyboardType="decimal-pad"
            className="flex-1"
          />
        </View>
        <View className="flex-row gap-3">
          <TextField
            label="NH₃"
            value={ammonia}
            onChangeText={setAmmonia}
            error={errors.ammonia}
            placeholder="0"
            keyboardType="decimal-pad"
            className="flex-1"
          />
          <TextField
            label="NO₂"
            value={nitrite}
            onChangeText={setNitrite}
            error={errors.nitrite}
            placeholder="0"
            keyboardType="decimal-pad"
            className="flex-1"
          />
          <TextField
            label="NO₃"
            value={nitrate}
            onChangeText={setNitrate}
            error={errors.nitrate}
            placeholder="10"
            keyboardType="decimal-pad"
            className="flex-1"
          />
        </View>
        <TextField
          label="Notes"
          value={notes}
          onChangeText={setNotes}
          placeholder="Anything to remember"
          multiline
        />
        <Button
          label={createTest.isPending ? 'Saving…' : 'Save test'}
          onPress={handleSubmit}
          disabled={createTest.isPending}
        />
      </View>
    </ScrollView>
  );
}
