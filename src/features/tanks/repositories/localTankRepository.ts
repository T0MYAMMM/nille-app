import { desc, eq } from 'drizzle-orm';

import { getDb } from '@/lib/db';
import { tanks } from '@/lib/db/schema';
import { createId, NotFoundError } from '@/lib/repositories';
import type { Tank } from '@/types';

import { tankRowToDomain } from './mappers';
import type { TankInput, TankRepository } from './types';

export const localTankRepository: TankRepository = {
  async list(): Promise<Tank[]> {
    const rows = await getDb().select().from(tanks).orderBy(desc(tanks.updatedAtMs));
    return rows.map(tankRowToDomain);
  },

  async get(id: string): Promise<Tank | null> {
    const row = await getDb().select().from(tanks).where(eq(tanks.id, id)).get();
    return row ? tankRowToDomain(row) : null;
  },

  async create(input: TankInput): Promise<Tank> {
    const now = Date.now();
    const id = createId();
    const inserted = await getDb()
      .insert(tanks)
      .values({
        id,
        name: input.name,
        capacityLiters: input.capacityLiters,
        waterType: input.waterType,
        setupDateMs: new Date(input.setupDate).getTime(),
        notes: input.notes ?? null,
        imageUrl: input.imageUrl ?? null,
        createdAtMs: now,
        updatedAtMs: now,
      })
      .returning()
      .get();
    return tankRowToDomain(inserted);
  },

  async update(id: string, patch: Partial<TankInput>): Promise<Tank> {
    const next = await getDb()
      .update(tanks)
      .set({
        ...(patch.name !== undefined && { name: patch.name }),
        ...(patch.capacityLiters !== undefined && {
          capacityLiters: patch.capacityLiters,
        }),
        ...(patch.waterType !== undefined && { waterType: patch.waterType }),
        ...(patch.setupDate !== undefined && {
          setupDateMs: new Date(patch.setupDate).getTime(),
        }),
        ...(patch.notes !== undefined && { notes: patch.notes }),
        ...(patch.imageUrl !== undefined && { imageUrl: patch.imageUrl }),
        updatedAtMs: Date.now(),
      })
      .where(eq(tanks.id, id))
      .returning()
      .get();
    if (!next) throw new NotFoundError('Tank', id);
    return tankRowToDomain(next);
  },

  async delete(id: string): Promise<void> {
    const deleted = await getDb().delete(tanks).where(eq(tanks.id, id)).returning().get();
    if (!deleted) throw new NotFoundError('Tank', id);
  },
};
