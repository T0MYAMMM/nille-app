import { create } from 'zustand';

export type SessionUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
};

type SessionState = {
  user: SessionUser | null;
  status: 'unknown' | 'authenticated' | 'unauthenticated';
  setUser: (user: SessionUser | null) => void;
  reset: () => void;
};

/**
 * In-memory session state. We do NOT persist the user object via Zustand —
 * Firebase Auth owns the source of truth and rehydrates on app start via
 * its own (SecureStore-backed) persistence. This store just mirrors that
 * value for fast synchronous reads in the UI.
 */
export const useSessionStore = create<SessionState>((set) => ({
  user: null,
  status: 'unknown',
  setUser: (user) =>
    set({
      user,
      status: user ? 'authenticated' : 'unauthenticated',
    }),
  reset: () => set({ user: null, status: 'unauthenticated' }),
}));
