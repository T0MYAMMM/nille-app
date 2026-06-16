import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import { signUpSchema, useSignUp, type SignUpValues } from '@/features/auth';

export default function SignUpScreen() {
  const router = useRouter();
  const signUp = useSignUp();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof SignUpValues, string>>>({});
  const [submitError, setSubmitError] = useState<string | undefined>(undefined);

  async function handleSubmit() {
    setSubmitError(undefined);
    const parsed = signUpSchema.safeParse({
      displayName,
      email,
      password,
      confirmPassword,
    });
    if (!parsed.success) {
      const next: Partial<Record<keyof SignUpValues, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof SignUpValues | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    try {
      await signUp.mutateAsync({
        displayName: parsed.data.displayName,
        email: parsed.data.email,
        password: parsed.data.password,
      });
      router.replace('/');
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Sign up failed');
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-surface"
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, paddingTop: 80 }}>
        <Text variant="display" className="text-ocean-800">
          Create account
        </Text>
        <Text variant="body" className="mt-2 text-surface-ink-muted">
          Join Nille and start tracking your aquariums.
        </Text>

        <View className="mt-8 gap-4">
          <TextField
            label="Name"
            value={displayName}
            onChangeText={setDisplayName}
            error={errors.displayName}
            placeholder="Your name"
            autoCapitalize="words"
          />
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
            autoComplete="password-new"
          />
          <TextField
            label="Confirm password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            error={errors.confirmPassword}
            placeholder="••••••••"
            secureTextEntry
          />
          {submitError && (
            <Text variant="caption" className="text-reef-600">
              {submitError}
            </Text>
          )}
          <Button
            label={signUp.isPending ? 'Creating…' : 'Create account'}
            onPress={handleSubmit}
            disabled={signUp.isPending}
          />
        </View>

        <View className="mt-6 flex-row justify-center gap-1">
          <Text variant="body" className="text-surface-ink-muted">
            Already have one?
          </Text>
          <Link href="/sign-in" className="text-ocean-700">
            <Text variant="bodyMedium" className="text-ocean-700">
              Sign in
            </Text>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
