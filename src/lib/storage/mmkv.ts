import { MMKV } from 'react-native-mmkv';

export const appStorage = new MMKV({ id: 'nille.app' });
export const cacheStorage = new MMKV({ id: 'nille.cache' });

export const StorageKeys = {
  onboardingCompleted: 'onboarding.completed',
  themePreference: 'theme.preference',
  lastViewedTankId: 'tanks.lastViewedId',
  fishSeedVersion: 'fish.seedVersion',
} as const;

export type StorageKey = (typeof StorageKeys)[keyof typeof StorageKeys];

export const storage = {
  getString(key: StorageKey): string | undefined {
    return appStorage.getString(key);
  },
  setString(key: StorageKey, value: string): void {
    appStorage.set(key, value);
  },
  getBool(key: StorageKey): boolean | undefined {
    return appStorage.getBoolean(key);
  },
  setBool(key: StorageKey, value: boolean): void {
    appStorage.set(key, value);
  },
  getNumber(key: StorageKey): number | undefined {
    return appStorage.getNumber(key);
  },
  setNumber(key: StorageKey, value: number): void {
    appStorage.set(key, value);
  },
  remove(key: StorageKey): void {
    appStorage.delete(key);
  },
};
