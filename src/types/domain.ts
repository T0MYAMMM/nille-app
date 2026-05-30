/**
 * Domain types for the Nille app. These are the canonical shapes used
 * across the UI, state stores, and repositories. Persistence-specific
 * shapes (Drizzle rows, Firestore documents) live next to their adapters.
 */

export type CareLevel = 'beginner' | 'intermediate' | 'advanced';
export type Diet = 'herbivore' | 'carnivore' | 'omnivore';
export type WaterType = 'freshwater' | 'brackish' | 'saltwater';
export type Temperament = 'peaceful' | 'semi-aggressive' | 'aggressive';

export type WaterParameters = {
  phMin: number;
  phMax: number;
  tempMinC: number;
  tempMaxC: number;
  hardnessMinDkh?: number;
  hardnessMaxDkh?: number;
};

export type FishSpecies = {
  id: string;
  scientificName: string;
  commonName: string;
  localName?: string;
  origin?: string;
  imageUrl?: string;
  description?: string;
  habitat?: string;
  waterType: WaterType;
  diet: Diet;
  careLevel: CareLevel;
  temperament: Temperament;
  maxSizeCm?: number;
  minTankLiters?: number;
  waterParameters: WaterParameters;
  compatibleWith?: string[];
};

export type Tank = {
  id: string;
  name: string;
  capacityLiters: number;
  waterType: WaterType;
  setupDate: string; // ISO
  notes?: string;
  imageUrl?: string;
};

export type WaterTest = {
  id: string;
  tankId: string;
  measuredAt: string; // ISO
  ph?: number;
  temperatureC?: number;
  ammonia?: number;
  nitrite?: number;
  nitrate?: number;
  notes?: string;
};

export type TankResident = {
  id: string;
  tankId: string;
  speciesId: string;
  nickname?: string;
  addedAt: string; // ISO
  count: number;
};

export type ReminderKind = 'feeding' | 'water-change' | 'water-test' | 'medication';

export type Reminder = {
  id: string;
  tankId: string;
  kind: ReminderKind;
  title: string;
  cadenceHours: number;
  nextDueAt: string; // ISO
  enabled: boolean;
};

export type FeedingLog = {
  id: string;
  tankId: string;
  fedAt: string; // ISO
  foodType?: string;
  notes?: string;
};
