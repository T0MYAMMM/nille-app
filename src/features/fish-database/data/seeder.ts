import { fishSpeciesRepository } from '../repositories';
import { normalizeSpeciesList, type RawSpeciesRecord } from './normalizer';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const rawSeed = require('./ornamental_fish_seed.json') as RawSpeciesRecord[];

/** Bump when the seed dataset or normalizer materially changes. */
export const FISH_SEED_VERSION = 1;

/**
 * Idempotent seed import. Caller decides whether to run (typically via
 * `useSeedFishDatabase()` which gates on a version flag in MMKV).
 *
 * Returns the number of records written so the caller can surface a
 * dev-mode signal without forcing the UI to depend on it.
 */
export async function seedFishDatabase(): Promise<number> {
  const normalized = normalizeSpeciesList(rawSeed);
  await fishSpeciesRepository.bulkUpsert(normalized);
  return normalized.length;
}
