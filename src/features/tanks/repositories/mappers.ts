import type { TankRow } from '@/lib/db/schema';
import type { Tank } from '@/types';

export function tankRowToDomain(row: TankRow): Tank {
  return {
    id: row.id,
    name: row.name,
    capacityLiters: row.capacityLiters,
    waterType: row.waterType,
    setupDate: new Date(row.setupDateMs).toISOString(),
    notes: row.notes ?? undefined,
    imageUrl: row.imageUrl ?? undefined,
  };
}
