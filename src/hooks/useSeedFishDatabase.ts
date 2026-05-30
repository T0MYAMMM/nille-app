import { useEffect, useState } from 'react';

import { FISH_SEED_VERSION, seedFishDatabase } from '@/features/fish-database/data/seeder';
import { storage, StorageKeys } from '@/lib/storage/mmkv';

type SeedState = 'idle' | 'seeding' | 'ready' | 'failed';

/**
 * Runs the bundled Indonesian fish seed once per version. The version
 * flag lives in MMKV so subsequent app launches skip the work entirely.
 *
 * Pass `enabled=false` to defer until the DB migrations have completed
 * — calling it before the tables exist will fail.
 */
export function useSeedFishDatabase(enabled: boolean): { state: SeedState; error?: Error } {
  const [state, setState] = useState<SeedState>('idle');
  const [error, setError] = useState<Error | undefined>(undefined);

  useEffect(() => {
    if (!enabled) return;

    const currentVersion = storage.getNumber(StorageKeys.fishSeedVersion) ?? 0;
    if (currentVersion >= FISH_SEED_VERSION) {
      setState('ready');
      return;
    }

    let cancelled = false;
    setState('seeding');
    seedFishDatabase()
      .then((written) => {
        if (cancelled) return;
        storage.setNumber(StorageKeys.fishSeedVersion, FISH_SEED_VERSION);
        if (__DEV__) {
          // eslint-disable-next-line no-console
          console.log(`[seed] wrote ${written} fish species (v${FISH_SEED_VERSION})`);
        }
        setState('ready');
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setError(err);
        setState('failed');
      });

    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return { state, error };
}
