import type { Repository } from '@/lib/repositories';
import type { Tank, WaterType } from '@/types';

export type TankInput = {
  name: string;
  capacityLiters: number;
  waterType: WaterType;
  setupDate: string; // ISO
  notes?: string;
  imageUrl?: string;
};

export type TankRepository = Repository<Tank, TankInput>;
