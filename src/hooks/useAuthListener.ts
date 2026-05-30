import { onAuthStateChanged } from 'firebase/auth';
import { useEffect } from 'react';

import { getFirebaseAuth } from '@/lib/firebase/client';
import { useSessionStore } from '@/stores';

/**
 * Bridges Firebase Auth → sessionStore. Mount once at the app root.
 * Skips initialization gracefully if Firebase env isn't configured yet
 * so the foundation boots cleanly before Phase 5 auth wiring.
 */
export function useAuthListener() {
  const setUser = useSessionStore((s) => s.setUser);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    try {
      const auth = getFirebaseAuth();
      unsubscribe = onAuthStateChanged(auth, (fbUser) => {
        if (!fbUser) {
          setUser(null);
          return;
        }
        setUser({
          uid: fbUser.uid,
          email: fbUser.email,
          displayName: fbUser.displayName,
          photoURL: fbUser.photoURL,
        });
      });
    } catch (err) {
      if (__DEV__) {
        console.warn('[useAuthListener] Firebase not initialized:', err);
      }
      setUser(null);
    }
    return () => unsubscribe?.();
  }, [setUser]);
}
