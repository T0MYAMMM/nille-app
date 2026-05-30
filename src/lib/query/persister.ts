import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';

import { cacheStorage } from '@/lib/storage/mmkv';

/**
 * Synchronous persister backed by MMKV. We persist a single blob under
 * a versioned key so we can bust the cache when shapes change without
 * touching anything else.
 */
const CACHE_VERSION = 'v1';
const CACHE_KEY = `tanstack-query.${CACHE_VERSION}`;

export const queryPersister = createSyncStoragePersister({
  storage: {
    getItem: (key) => cacheStorage.getString(key) ?? null,
    setItem: (key, value) => cacheStorage.set(key, value),
    removeItem: (key) => cacheStorage.delete(key),
  },
  key: CACHE_KEY,
  throttleTime: 1000,
});

export const QUERY_CACHE_BUSTER = CACHE_VERSION;
