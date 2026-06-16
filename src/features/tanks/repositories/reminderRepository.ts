import { asc, eq } from 'drizzle-orm';

import { getDb } from '@/lib/db';
import { reminders } from '@/lib/db/schema';
import { createId, NotFoundError } from '@/lib/repositories';
import type { Reminder, ReminderKind } from '@/types';

export type ReminderInput = {
  tankId: string;
  kind: ReminderKind;
  title: string;
  cadenceHours: number;
  nextDueAt: string;
  enabled?: boolean;
};

type Row = typeof reminders.$inferSelect;

function rowToDomain(row: Row): Reminder {
  return {
    id: row.id,
    tankId: row.tankId,
    kind: row.kind,
    title: row.title,
    cadenceHours: row.cadenceHours,
    nextDueAt: new Date(row.nextDueAtMs).toISOString(),
    enabled: row.enabled,
  };
}

export const reminderRepository = {
  async listForTank(tankId: string): Promise<Reminder[]> {
    const rows = await getDb()
      .select()
      .from(reminders)
      .where(eq(reminders.tankId, tankId))
      .orderBy(asc(reminders.nextDueAtMs));
    return rows.map(rowToDomain);
  },

  async listUpcoming(limit = 20): Promise<Reminder[]> {
    const rows = await getDb()
      .select()
      .from(reminders)
      .where(eq(reminders.enabled, true))
      .orderBy(asc(reminders.nextDueAtMs))
      .limit(limit);
    return rows.map(rowToDomain);
  },

  async create(input: ReminderInput): Promise<Reminder> {
    const id = createId();
    const inserted = await getDb()
      .insert(reminders)
      .values({
        id,
        tankId: input.tankId,
        kind: input.kind,
        title: input.title,
        cadenceHours: input.cadenceHours,
        nextDueAtMs: new Date(input.nextDueAt).getTime(),
        enabled: input.enabled ?? true,
      })
      .returning()
      .get();
    return rowToDomain(inserted);
  },

  async toggle(id: string, enabled: boolean): Promise<Reminder> {
    const next = await getDb()
      .update(reminders)
      .set({ enabled })
      .where(eq(reminders.id, id))
      .returning()
      .get();
    if (!next) throw new NotFoundError('Reminder', id);
    return rowToDomain(next);
  },

  async advance(id: string): Promise<Reminder> {
    const existing = await getDb()
      .select()
      .from(reminders)
      .where(eq(reminders.id, id))
      .get();
    if (!existing) throw new NotFoundError('Reminder', id);
    const nextDueMs = Date.now() + existing.cadenceHours * 60 * 60 * 1000;
    const next = await getDb()
      .update(reminders)
      .set({ nextDueAtMs: nextDueMs })
      .where(eq(reminders.id, id))
      .returning()
      .get();
    return rowToDomain(next!);
  },

  async delete(id: string): Promise<void> {
    const deleted = await getDb()
      .delete(reminders)
      .where(eq(reminders.id, id))
      .returning()
      .get();
    if (!deleted) throw new NotFoundError('Reminder', id);
  },
};
