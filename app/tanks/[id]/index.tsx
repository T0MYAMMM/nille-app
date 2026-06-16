import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, View } from 'react-native';

import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Text } from '@/components/ui/Text';
import { formatRelativeDays, formatTankSize } from '@/helpers/format';
import {
  ReminderList,
  ResidentList,
  WaterTestList,
  useAdvanceReminder,
  useDeleteReminder,
  useDeleteTank,
  useLatestFeeding,
  useLogFeeding,
  useReminders,
  useRemoveResident,
  useResidents,
  useTank,
  useToggleReminder,
  useWaterTests,
} from '@/features/tanks';
import { colors } from '@/theme';

type TabKey = 'tests' | 'residents' | 'reminders';

export default function TankDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [tab, setTab] = useState<TabKey>('tests');

  const { data: tank, isLoading } = useTank(id);
  const { data: tests = [] } = useWaterTests(id ?? '');
  const { data: residents = [] } = useResidents(id ?? '');
  const { data: reminders = [] } = useReminders(id ?? '');
  const { data: lastFeed } = useLatestFeeding(id ?? '');

  const logFeeding = useLogFeeding(id ?? '');
  const removeResident = useRemoveResident(id ?? '');
  const toggleReminder = useToggleReminder(id ?? '');
  const advanceReminder = useAdvanceReminder(id ?? '');
  const deleteReminder = useDeleteReminder(id ?? '');
  const deleteTank = useDeleteTank();

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-surface">
        <ActivityIndicator color={colors.ocean[700]} />
      </View>
    );
  }

  if (!tank || !id) {
    return (
      <View className="flex-1 items-center justify-center bg-surface px-6">
        <Text variant="title" className="text-reef-600">
          Tank not found
        </Text>
      </View>
    );
  }

  function confirmDelete() {
    if (!tank) return;
    Alert.alert('Delete tank?', `This removes ${tank.name} and all related records.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteTank.mutate(tank.id),
      },
    ]);
  }

  return (
    <View className="flex-1 bg-surface">
      <Stack.Screen
        options={{
          title: tank.name,
          headerRight: () => (
            <Link href={{ pathname: '/tanks/[id]/edit', params: { id } }} asChild>
              <Pressable accessibilityLabel="Edit tank" className="px-2 py-1">
                <Ionicons name="create-outline" size={22} color={colors.ocean[800]} />
              </Pressable>
            </Link>
          ),
        }}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <View className="h-56 w-full bg-ocean-100">
          {tank.imageUrl ? (
            <Image
              source={{ uri: tank.imageUrl }}
              contentFit="cover"
              style={{ width: '100%', height: '100%' }}
            />
          ) : (
            <View className="h-full w-full items-center justify-center">
              <Ionicons name="water" size={56} color={colors.ocean[400]} />
            </View>
          )}
          <LinearGradient
            colors={['transparent', 'rgba(11,42,74,0.85)']}
            style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 100 }}
          />
          <View className="absolute bottom-4 left-5 right-5">
            <Text variant="caption" className="text-ocean-100">
              {formatTankSize(tank.capacityLiters)} · {tank.waterType}
            </Text>
            <Text variant="display" className="mt-1 text-white">
              {tank.name}
            </Text>
          </View>
        </View>

        <View className="gap-5 px-5 pt-5">
          <View className="flex-row gap-3">
            <Pressable
              accessibilityRole="button"
              onPress={() => logFeeding.mutate({ tankId: id })}
              className="flex-1 items-center rounded-xl2 bg-ocean-700 py-3 active:bg-ocean-800"
            >
              <Text variant="caption" className="text-ocean-100">
                {lastFeed ? `Last fed ${formatRelativeDays(lastFeed.fedAt)}` : 'No feedings yet'}
              </Text>
              <Text variant="bodyMedium" className="mt-0.5 text-white">
                Log feeding
              </Text>
            </Pressable>
            <Link href={{ pathname: '/tanks/[id]/log-test', params: { id } }} asChild>
              <Pressable className="flex-1 items-center rounded-xl2 bg-surface-muted py-3 active:bg-surface-subtle">
                <Text variant="caption" className="text-surface-ink-muted">
                  Water
                </Text>
                <Text variant="bodyMedium" className="mt-0.5 text-ocean-800">
                  Log test
                </Text>
              </Pressable>
            </Link>
          </View>

          <SegmentedControl<TabKey>
            value={tab}
            onChange={setTab}
            options={[
              { value: 'tests', label: `Tests (${tests.length})` },
              { value: 'residents', label: `Fish (${residents.length})` },
              { value: 'reminders', label: `Reminders (${reminders.length})` },
            ]}
          />

          <View className="flex-row justify-end">
            {tab === 'residents' ? (
              <Link href={{ pathname: '/tanks/[id]/add-resident', params: { id } }} asChild>
                <Pressable className="rounded-full bg-ocean-50 px-4 py-2 active:bg-ocean-100">
                  <Text variant="caption" className="text-ocean-800">
                    + Add resident
                  </Text>
                </Pressable>
              </Link>
            ) : tab === 'reminders' ? (
              <Link href={{ pathname: '/tanks/[id]/add-reminder', params: { id } }} asChild>
                <Pressable className="rounded-full bg-ocean-50 px-4 py-2 active:bg-ocean-100">
                  <Text variant="caption" className="text-ocean-800">
                    + New reminder
                  </Text>
                </Pressable>
              </Link>
            ) : (
              <Link href={{ pathname: '/tanks/[id]/log-test', params: { id } }} asChild>
                <Pressable className="rounded-full bg-ocean-50 px-4 py-2 active:bg-ocean-100">
                  <Text variant="caption" className="text-ocean-800">
                    + Log test
                  </Text>
                </Pressable>
              </Link>
            )}
          </View>

          {tab === 'tests' && <WaterTestList tests={tests} />}
          {tab === 'residents' && (
            <ResidentList
              residents={residents}
              onRemove={(rid) => removeResident.mutate(rid)}
            />
          )}
          {tab === 'reminders' && (
            <ReminderList
              reminders={reminders}
              onToggle={(rid, enabled) =>
                toggleReminder.mutate({ id: rid, enabled })
              }
              onComplete={(rid) => advanceReminder.mutate(rid)}
              onDelete={(rid) => deleteReminder.mutate(rid)}
            />
          )}

          <Pressable
            accessibilityRole="button"
            onPress={confirmDelete}
            className="mt-4 items-center rounded-full bg-reef-50 py-3 active:bg-reef-100"
          >
            <Text variant="button" className="text-reef-700">
              Delete tank
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}
