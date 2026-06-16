import type { StateStorage } from 'zustand/middleware';

import { appStorage } from '@/lib/storage/mmkv';

/**
 * Zustand `persist` middleware adapter for MMKV. MMKV is synchronous;
 * Zustand expects a sync-or-async API, so we satisfy the contract with
 * direct calls (no Promise wrapping needed — the middleware handles both).
 */
export const mmkvStateStorage: StateStorage = {
  getItem: (name) => appStorage.getString(name) ?? null,
  setItem: (name, value) => {
    appStorage.set(name, value);
  },
  removeItem: (name) => {
    appStorage.delete(name);
  },
};
