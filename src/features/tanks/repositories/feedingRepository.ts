import { desc, eq } from 'drizzle-orm';

import { getDb } from '@/lib/db';
import { feedingLogs } from '@/lib/db/schema';
import { createId, NotFoundError } from '@/lib/repositories';
import type { FeedingLog } from '@/types';

export type FeedingInput = {
  tankId: string;
  fedAt?: string;
  foodType?: string;
  notes?: string;
};

type Row = typeof feedingLogs.$inferSelect;

function rowToDomain(row: Row): FeedingLog {
  return {
    id: row.id,
    tankId: row.tankId,
    fedAt: new Date(row.fedAtMs).toISOString(),
    foodType: row.foodType ?? undefined,
    notes: row.notes ?? undefined,
  };
}

export const feedingRepository = {
  async listForTank(tankId: string, limit = 20): Promise<FeedingLog[]> {
    const rows = await getDb()
      .select()
      .from(feedingLogs)
      .where(eq(feedingLogs.tankId, tankId))
      .orderBy(desc(feedingLogs.fedAtMs))
      .limit(limit);
    return rows.map(rowToDomain);
  },

  async latestForTank(tankId: string): Promise<FeedingLog | null> {
    const row = await getDb()
      .select()
      .from(feedingLogs)
      .where(eq(feedingLogs.tankId, tankId))
      .orderBy(desc(feedingLogs.fedAtMs))
      .limit(1)
      .get();
    return row ? rowToDomain(row) : null;
  },

  async create(input: FeedingInput): Promise<FeedingLog> {
    const id = createId();
    const inserted = await getDb()
      .insert(feedingLogs)
      .values({
        id,
        tankId: input.tankId,
        fedAtMs: input.fedAt ? new Date(input.fedAt).getTime() : Date.now(),
        foodType: input.foodType ?? null,
        notes: input.notes ?? null,
      })
      .returning()
      .get();
    return rowToDomain(inserted);
  },

  async delete(id: string): Promise<void> {
    const deleted = await getDb()
      .delete(feedingLogs)
      .where(eq(feedingLogs.id, id))
      .returning()
      .get();
    if (!deleted) throw new NotFoundError('FeedingLog', id);
  },
};
