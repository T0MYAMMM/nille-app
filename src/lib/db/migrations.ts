import { useMigrations as useDrizzleMigrations } from 'drizzle-orm/expo-sqlite/migrator';

import { getDb } from './client';

// Drizzle generates `migrations.js` + `_journal.json` into ./migrations/
// when you run `npm run db:generate`. Until that's been run at least
// once we want the app to boot anyway — without applying any migrations —
// so we resolve to an empty bundle in that case.
type MigrationsBundle = Parameters<typeof useDrizzleMigrations>[1];

const EMPTY_BUNDLE: MigrationsBundle = {
  journal: { version: '5', dialect: 'sqlite', entries: [] },
  migrations: {},
};

function loadMigrationsBundle(): MigrationsBundle {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('./migrations/migrations') as MigrationsBundle;
  } catch (err) {
    if (__DEV__) {
      console.warn(
        '[db] No generated migrations found. Run `npm run db:generate`. Booting with empty bundle.',
        err,
      );
    }
    return EMPTY_BUNDLE;
  }
}

const migrationsBundle = loadMigrationsBundle();

export function useDbMigrations() {
  return useDrizzleMigrations(getDb(), migrationsBundle);
}
