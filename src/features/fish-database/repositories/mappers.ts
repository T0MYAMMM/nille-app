import type { FishSpeciesInsert, FishSpeciesRow } from '@/lib/db/schema';
import type { FishSpecies } from '@/types';

export function fishRowToDomain(row: FishSpeciesRow): FishSpecies {
  return {
    id: row.id,
    scientificName: row.scientificName,
    commonName: row.commonName,
    localName: row.localName ?? undefined,
    origin: row.origin ?? undefined,
    imageUrl: row.imageUrl ?? undefined,
    description: row.description ?? undefined,
    habitat: row.habitat ?? undefined,
    waterType: row.waterType,
    diet: row.diet,
    careLevel: row.careLevel,
    temperament: row.temperament,
    maxSizeCm: row.maxSizeCm ?? undefined,
    minTankLiters: row.minTankLiters ?? undefined,
    waterParameters: {
      phMin: row.phMin,
      phMax: row.phMax,
      tempMinC: row.tempMinC,
      tempMaxC: row.tempMaxC,
      hardnessMinDkh: row.hardnessMinDkh ?? undefined,
      hardnessMaxDkh: row.hardnessMaxDkh ?? undefined,
    },
    compatibleWith: row.compatibleWithJson
      ? (JSON.parse(row.compatibleWithJson) as string[])
      : undefined,
  };
}

export function fishDomainToInsert(species: FishSpecies): FishSpeciesInsert {
  return {
    id: species.id,
    scientificName: species.scientificName,
    commonName: species.commonName,
    localName: species.localName ?? null,
    origin: species.origin ?? null,
    imageUrl: species.imageUrl ?? null,
    description: species.description ?? null,
    habitat: species.habitat ?? null,
    waterType: species.waterType,
    diet: species.diet,
    careLevel: species.careLevel,
    temperament: species.temperament,
    maxSizeCm: species.maxSizeCm ?? null,
    minTankLiters: species.minTankLiters ?? null,
    phMin: species.waterParameters.phMin,
    phMax: species.waterParameters.phMax,
    tempMinC: species.waterParameters.tempMinC,
    tempMaxC: species.waterParameters.tempMaxC,
    hardnessMinDkh: species.waterParameters.hardnessMinDkh ?? null,
    hardnessMaxDkh: species.waterParameters.hardnessMaxDkh ?? null,
    compatibleWithJson: species.compatibleWith
      ? JSON.stringify(species.compatibleWith)
      : null,
    syncedAtMs: Date.now(),
  };
}
