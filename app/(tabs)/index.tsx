import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/ui/EmptyState';
import { Text } from '@/components/ui/Text';
import { TankStatusRow, UpcomingTaskCard } from '@/features/dashboard';
import { useTanks, useUpcomingReminders } from '@/features/tanks';
import { useSessionStore } from '@/stores';
import { colors } from '@/theme';

export default function DashboardScreen() {
  const user = useSessionStore((s) => s.user);
  const { data: tanks = [] } = useTanks();
  const { data: reminders = [] } = useUpcomingReminders(8);

  const firstName = user?.displayName?.split(' ')[0];

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View className="px-5 pb-2 pt-4">
          <Text variant="caption" className="text-surface-ink-muted">
            {firstName ? `Halo, ${firstName}` : 'Selamat datang'}
          </Text>
          <Text variant="display" className="mt-1 text-ocean-800">
            Your reef, at a glance.
          </Text>
        </View>

        <View className="mx-5 mt-4 rounded-xl3 bg-ocean-800 p-6">
          <Text variant="overline" className="text-ocean-100">
            Today
          </Text>
          <Text variant="title" className="mt-2 text-white">
            {reminders.length === 0
              ? 'No pending tasks'
              : `${reminders.length} task${reminders.length === 1 ? '' : 's'} to handle`}
          </Text>
          <Text variant="body" className="mt-1 text-ocean-100">
            {reminders.length === 0
              ? 'Add reminders to your tanks and we’ll surface them here.'
              : 'Tap a task to jump to the tank.'}
          </Text>
        </View>

        <Section title="Tanks">
          {tanks.length === 0 ? (
            <EmptyState
              title="No tanks yet"
              description="Add an aquarium from the My Tanks tab."
            />
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20 }}
            >
              {tanks.map((tank) => (
                <TankStatusRow key={tank.id} tank={tank} />
              ))}
              <Link href="/tanks/new" asChild>
                <Pressable className="h-24 w-24 items-center justify-center rounded-xl2 border border-dashed border-ocean-200 active:bg-surface-muted">
                  <Ionicons name="add" size={22} color={colors.ocean[700]} />
                  <Text variant="caption" className="mt-1 text-ocean-700">
                    New
                  </Text>
                </Pressable>
              </Link>
            </ScrollView>
          )}
        </Section>

        <Section title="Upcoming">
          {reminders.length === 0 ? (
            <EmptyState
              title="All clear"
              description="Enable reminders on a tank to see them here."
            />
          ) : (
            <View className="px-5">
              {reminders.map((r) => (
                <UpcomingTaskCard key={r.id} reminder={r} />
              ))}
            </View>
          )}
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="mt-6 gap-3">
      <Text variant="overline" className="px-5 text-surface-ink-muted">
        {title}
      </Text>
      {children}
    </View>
  );
}
