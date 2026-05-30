import { desc, eq } from 'drizzle-orm';

import { getDb } from '@/lib/db';
import { tankResidents } from '@/lib/db/schema';
import { createId, NotFoundError } from '@/lib/repositories';
import type { TankResident } from '@/types';

export type ResidentInput = {
  tankId: string;
  speciesId: string;
  nickname?: string;
  addedAt?: string;
  count?: number;
};

type Row = typeof tankResidents.$inferSelect;

function rowToDomain(row: Row): TankResident {
  return {
    id: row.id,
    tankId: row.tankId,
    speciesId: row.speciesId,
    nickname: row.nickname ?? undefined,
    addedAt: new Date(row.addedAtMs).toISOString(),
    count: row.count,
  };
}

export const residentRepository = {
  async listForTank(tankId: string): Promise<TankResident[]> {
    const rows = await getDb()
      .select()
      .from(tankResidents)
      .where(eq(tankResidents.tankId, tankId))
      .orderBy(desc(tankResidents.addedAtMs));
    return rows.map(rowToDomain);
  },

  async create(input: ResidentInput): Promise<TankResident> {
    const id = createId();
    const inserted = await getDb()
      .insert(tankResidents)
      .values({
        id,
        tankId: input.tankId,
        speciesId: input.speciesId,
        nickname: input.nickname ?? null,
        addedAtMs: input.addedAt ? new Date(input.addedAt).getTime() : Date.now(),
        count: input.count ?? 1,
      })
      .returning()
      .get();
    return rowToDomain(inserted);
  },

  async updateCount(id: string, count: number): Promise<TankResident> {
    const next = await getDb()
      .update(tankResidents)
      .set({ count })
      .where(eq(tankResidents.id, id))
      .returning()
      .get();
    if (!next) throw new NotFoundError('TankResident', id);
    return rowToDomain(next);
  },

  async delete(id: string): Promise<void> {
    const deleted = await getDb()
      .delete(tankResidents)
      .where(eq(tankResidents.id, id))
      .returning()
      .get();
    if (!deleted) throw new NotFoundError('TankResident', id);
  },
};
