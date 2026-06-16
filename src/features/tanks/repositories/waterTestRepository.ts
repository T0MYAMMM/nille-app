import { desc, eq } from 'drizzle-orm';

import { getDb } from '@/lib/db';
import { waterTests } from '@/lib/db/schema';
import { createId, NotFoundError } from '@/lib/repositories';
import type { WaterTest } from '@/types';

export type WaterTestInput = {
  tankId: string;
  measuredAt: string;
  ph?: number;
  temperatureC?: number;
  ammonia?: number;
  nitrite?: number;
  nitrate?: number;
  notes?: string;
};

type Row = typeof waterTests.$inferSelect;

function rowToDomain(row: Row): WaterTest {
  return {
    id: row.id,
    tankId: row.tankId,
    measuredAt: new Date(row.measuredAtMs).toISOString(),
    ph: row.ph ?? undefined,
    temperatureC: row.temperatureC ?? undefined,
    ammonia: row.ammonia ?? undefined,
    nitrite: row.nitrite ?? undefined,
    nitrate: row.nitrate ?? undefined,
    notes: row.notes ?? undefined,
  };
}

export const waterTestRepository = {
  async listForTank(tankId: string): Promise<WaterTest[]> {
    const rows = await getDb()
      .select()
      .from(waterTests)
      .where(eq(waterTests.tankId, tankId))
      .orderBy(desc(waterTests.measuredAtMs));
    return rows.map(rowToDomain);
  },

  async create(input: WaterTestInput): Promise<WaterTest> {
    const id = createId();
    const inserted = await getDb()
      .insert(waterTests)
      .values({
        id,
        tankId: input.tankId,
        measuredAtMs: new Date(input.measuredAt).getTime(),
        ph: input.ph ?? null,
        temperatureC: input.temperatureC ?? null,
        ammonia: input.ammonia ?? null,
        nitrite: input.nitrite ?? null,
        nitrate: input.nitrate ?? null,
        notes: input.notes ?? null,
      })
      .returning()
      .get();
    return rowToDomain(inserted);
  },

  async delete(id: string): Promise<void> {
    const deleted = await getDb()
      .delete(waterTests)
      .where(eq(waterTests.id, id))
      .returning()
      .get();
    if (!deleted) throw new NotFoundError('WaterTest', id);
  },
};
