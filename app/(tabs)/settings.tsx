import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/ui/Card';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Text } from '@/components/ui/Text';
import { useSignOut } from '@/features/auth';
import { useSessionStore, useUiPrefsStore, type ThemePreference } from '@/stores';
import { colors } from '@/theme';

export default function SettingsScreen() {
  const router = useRouter();
  const user = useSessionStore((s) => s.user);
  const themePreference = useUiPrefsStore((s) => s.themePreference);
  const setThemePreference = useUiPrefsStore((s) => s.setThemePreference);
  const signOut = useSignOut();

  async function handleSignOut() {
    await signOut.mutateAsync().catch(() => undefined);
    router.replace('/sign-in');
  }

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-surface">
      <View className="px-5 pb-3 pt-4">
        <Text variant="display" className="text-ocean-800">
          Settings
        </Text>
      </View>

      <View className="gap-4 px-5">
        <Card variant="muted">
          <View className="flex-row items-center gap-3">
            <View className="h-12 w-12 items-center justify-center rounded-full bg-ocean-700">
              <Ionicons name="person" size={22} color="white" />
            </View>
            <View className="flex-1">
              <Text variant="bodyMedium" className="text-surface-ink" numberOfLines={1}>
                {user?.displayName ?? 'Guest'}
              </Text>
              <Text variant="caption" className="text-surface-ink-muted" numberOfLines={1}>
                {user?.email ?? 'Local-only mode'}
              </Text>
            </View>
          </View>
        </Card>

        <View className="gap-2">
          <Text variant="overline" className="text-surface-ink-muted">
            Appearance
          </Text>
          <SegmentedControl<ThemePreference>
            value={themePreference}
            onChange={setThemePreference}
            options={[
              { value: 'system', label: 'System' },
              { value: 'light', label: 'Light' },
              { value: 'dark', label: 'Dark' },
            ]}
          />
          <Text variant="caption" className="text-surface-ink-muted">
            Dark mode renders in a later release.
          </Text>
        </View>

        {user && (
          <Pressable
            accessibilityRole="button"
            onPress={handleSignOut}
            className="mt-2 items-center rounded-full bg-reef-50 py-3 active:bg-reef-100"
          >
            <Text variant="button" className="text-reef-700">
              {signOut.isPending ? 'Signing out…' : 'Sign out'}
            </Text>
          </Pressable>
        )}

        <View className="mt-4 items-center">
          <Text variant="caption" className="text-surface-ink-muted">
            Nille v2.0.0
          </Text>
        </View>
      </View>

      <View className="absolute bottom-6 self-center">
        <Ionicons name="fish-outline" size={20} color={colors.ocean[200]} />
      </View>
    </SafeAreaView>
  );
}
