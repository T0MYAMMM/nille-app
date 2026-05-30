import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { mmkvStateStorage } from './mmkvAdapter';

export type ThemePreference = 'system' | 'light' | 'dark';

type UiPrefsState = {
  themePreference: ThemePreference;
  onboardingCompleted: boolean;
  lastViewedTankId: string | null;
  setThemePreference: (value: ThemePreference) => void;
  completeOnboarding: () => void;
  setLastViewedTankId: (tankId: string | null) => void;
};

export const useUiPrefsStore = create<UiPrefsState>()(
  persist(
    (set) => ({
      themePreference: 'system',
      onboardingCompleted: false,
      lastViewedTankId: null,
      setThemePreference: (value) => set({ themePreference: value }),
      completeOnboarding: () => set({ onboardingCompleted: true }),
      setLastViewedTankId: (tankId) => set({ lastViewedTankId: tankId }),
    }),
    {
      name: 'ui-prefs.v1',
      storage: createJSONStorage(() => mmkvStateStorage),
      version: 1,
    },
  ),
);
