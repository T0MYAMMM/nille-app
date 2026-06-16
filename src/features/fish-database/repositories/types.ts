import type { CareLevel, FishSpecies, Temperament, WaterType } from '@/types';

export type FishFilters = {
  query?: string;
  waterType?: WaterType;
  careLevel?: CareLevel;
  temperament?: Temperament;
  maxSizeCm?: number;
};

export interface FishSpeciesRepository {
  count(): Promise<number>;
  list(filters?: FishFilters): Promise<FishSpecies[]>;
  get(id: string): Promise<FishSpecies | null>;
  bulkUpsert(species: FishSpecies[]): Promise<void>;
}
