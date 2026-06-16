import { drizzle, type ExpoSQLiteDatabase } from 'drizzle-orm/expo-sqlite';
import { openDatabaseSync, type SQLiteDatabase } from 'expo-sqlite';

import * as schema from './schema';

const DB_NAME = 'nille.db';

let cachedExpoDb: SQLiteDatabase | undefined;
let cachedDrizzleDb: ExpoSQLiteDatabase<typeof schema> | undefined;

function getExpoDb(): SQLiteDatabase {
  if (!cachedExpoDb) {
    cachedExpoDb = openDatabaseSync(DB_NAME, { enableChangeListener: true });
    // Foreign keys are off by default on SQLite — enable for cascading deletes.
    cachedExpoDb.execSync('PRAGMA foreign_keys = ON;');
  }
  return cachedExpoDb;
}

export function getDb(): ExpoSQLiteDatabase<typeof schema> {
  if (!cachedDrizzleDb) {
    cachedDrizzleDb = drizzle(getExpoDb(), { schema });
  }
  return cachedDrizzleDb;
}

export type Database = ExpoSQLiteDatabase<typeof schema>;
export { schema };
