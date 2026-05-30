import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import { signInSchema, useSignIn, type SignInValues } from '@/features/auth';

export default function SignInScreen() {
  const router = useRouter();
  const signIn = useSignIn();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof SignInValues, string>>>({});
  const [submitError, setSubmitError] = useState<string | undefined>(undefined);

  async function handleSubmit() {
    setSubmitError(undefined);
    const parsed = signInSchema.safeParse({ email, password });
    if (!parsed.success) {
      const next: Partial<Record<keyof SignInValues, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof SignInValues | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    try {
      await signIn.mutateAsync(parsed.data);
      router.replace('/');
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Sign in failed');
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-surface"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, paddingTop: 80 }}>
        <Text variant="display" className="text-ocean-800">
          Welcome back
        </Text>
        <Text variant="body" className="mt-2 text-surface-ink-muted">
          Sign in to sync your tanks across devices.
        </Text>

        <View className="mt-8 gap-4">
          <TextField
            label="Email"
            value={email}
            onChangeText={setEmail}
            error={errors.email}
            placeholder="you@example.com"
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
          />
          <TextField
            label="Password"
            value={password}
            onChangeText={setPassword}
            error={errors.password}
            placeholder="••••••••"
            secureTextEntry
            autoComplete="password"
          />
          {submitError && (
            <Text variant="caption" className="text-reef-600">
              {submitError}
            </Text>
          )}
          <Button
            label={signIn.isPending ? 'Signing in…' : 'Sign in'}
            onPress={handleSubmit}
            disabled={signIn.isPending}
          />
        </View>

        <View className="mt-6 flex-row justify-center gap-1">
          <Text variant="body" className="text-surface-ink-muted">
            No account yet?
          </Text>
          <Link href="/sign-up" className="text-ocean-700">
            <Text variant="bodyMedium" className="text-ocean-700">
              Create one
            </Text>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
