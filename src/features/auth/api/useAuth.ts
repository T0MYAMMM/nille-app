import { useMutation } from '@tanstack/react-query';
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';

import { getFirebaseAuth } from '@/lib/firebase/client';

type SignInPayload = { email: string; password: string };
type SignUpPayload = { email: string; password: string; displayName: string };

export function useSignIn() {
  return useMutation({
    mutationFn: async ({ email, password }: SignInPayload) => {
      const auth = getFirebaseAuth();
      const credential = await signInWithEmailAndPassword(auth, email, password);
      return credential.user;
    },
  });
}

export function useSignUp() {
  return useMutation({
    mutationFn: async ({ email, password, displayName }: SignUpPayload) => {
      const auth = getFirebaseAuth();
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(credential.user, { displayName });
      return credential.user;
    },
  });
}

export function useSignOut() {
  return useMutation({
    mutationFn: async () => {
      await signOut(getFirebaseAuth());
    },
  });
}

export function usePasswordReset() {
  return useMutation({
    mutationFn: async (email: string) => {
      await sendPasswordResetEmail(getFirebaseAuth(), email);
    },
  });
}
