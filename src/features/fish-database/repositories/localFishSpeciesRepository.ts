import { and, asc, count, eq, lte, or, sql, type SQL } from 'drizzle-orm';

import { getDb } from '@/lib/db';
import { fishSpecies } from '@/lib/db/schema';
import type { FishSpecies } from '@/types';

import { fishDomainToInsert, fishRowToDomain } from './mappers';
import type { FishFilters, FishSpeciesRepository } from './types';

function buildWhere(filters: FishFilters | undefined): SQL | undefined {
  if (!filters) return undefined;
  const clauses: SQL[] = [];

  if (filters.query?.trim()) {
    const needle = `%${filters.query.trim().toLowerCase()}%`;
    clauses.push(
      or(
        sql`lower(${fishSpecies.commonName}) like ${needle}`,
        sql`lower(${fishSpecies.scientificName}) like ${needle}`,
        sql`lower(coalesce(${fishSpecies.localName}, '')) like ${needle}`,
      ) as SQL,
    );
  }
  if (filters.waterType) clauses.push(eq(fishSpecies.waterType, filters.waterType));
  if (filters.careLevel) clauses.push(eq(fishSpecies.careLevel, filters.careLevel));
  if (filters.temperament) clauses.push(eq(fishSpecies.temperament, filters.temperament));
  if (filters.maxSizeCm !== undefined) {
    clauses.push(lte(fishSpecies.maxSizeCm, filters.maxSizeCm));
  }

  if (clauses.length === 0) return undefined;
  if (clauses.length === 1) return clauses[0];
  return and(...clauses);
}

export const localFishSpeciesRepository: FishSpeciesRepository = {
  async count(): Promise<number> {
    const result = await getDb().select({ value: count() }).from(fishSpecies).get();
    return result?.value ?? 0;
  },

  async list(filters): Promise<FishSpecies[]> {
    const where = buildWhere(filters);
    const baseQuery = getDb().select().from(fishSpecies);
    const filtered = where ? baseQuery.where(where) : baseQuery;
    const rows = await filtered.orderBy(asc(fishSpecies.commonName));
    return rows.map(fishRowToDomain);
  },

  async get(id): Promise<FishSpecies | null> {
    const row = await getDb()
      .select()
      .from(fishSpecies)
      .where(eq(fishSpecies.id, id))
      .get();
    return row ? fishRowToDomain(row) : null;
  },

  async bulkUpsert(species): Promise<void> {
    if (species.length === 0) return;
    const rows = species.map(fishDomainToInsert);
    // Drizzle's onConflictDoUpdate requires a per-column set; we keep it
    // simple and just replace the whole record on conflict via raw `INSERT OR REPLACE`.
    await getDb().transaction(async (tx) => {
      for (const row of rows) {
        await tx
          .insert(fishSpecies)
          .values(row)
          .onConflictDoUpdate({ target: fishSpecies.id, set: row });
      }
    });
  },
};
