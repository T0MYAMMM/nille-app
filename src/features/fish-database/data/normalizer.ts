import type {
  CareLevel,
  Diet,
  FishSpecies,
  Temperament,
  WaterParameters,
  WaterType,
} from '@/types';

/**
 * Raw shape of the legacy Indonesian seed JSON. Field names mirror the
 * original dataset (Bahasa Indonesia); a few fields are inconsistent
 * (e.g. `kode_area` is sometimes a number, sometimes a string) so we
 * type them defensively as `unknown` and validate at parse time.
 */
export type RawSpeciesRecord = {
  id_spesies: string;
  nama_ilmiah: string;
  nama_populer: string;
  nama_lokal?: string;
  asal?: string;
  ciri_umum?: string;
  distribusi_habitat?: string;
  pemeliharaan?: string;
  ukuran_maksimum?: string;
  imageUrl?: string;
};

const DEFAULT_WATER_PARAMS: WaterParameters = {
  phMin: 6.5,
  phMax: 8.0,
  tempMinC: 24,
  tempMaxC: 28,
};

/** "12 cm", "12,5 cm", "12.5 cm" → 12 / 12.5. Returns undefined when absent. */
function parseSizeCm(raw: string | undefined): number | undefined {
  if (!raw) return undefined;
  const match = raw.match(/(\d+(?:[.,]\d+)?)\s*cm/i);
  if (!match || !match[1]) return undefined;
  const value = Number(match[1].replace(',', '.'));
  return Number.isFinite(value) ? value : undefined;
}

/**
 * Extracts the pH range from the `pemeliharaan` (husbandry) free-text.
 * Examples observed in the dataset:
 *   "pH 7,5–8"
 *   "pH 6.5 - 7.5"
 *   "pH: 7,0—8,0"
 */
function parsePhRange(raw: string): { phMin: number; phMax: number } | undefined {
  const match = raw.match(/pH[\s:]*([\d.,]+)\s*[-–—]\s*([\d.,]+)/i);
  if (!match || !match[1] || !match[2]) return undefined;
  const phMin = Number(match[1].replace(',', '.'));
  const phMax = Number(match[2].replace(',', '.'));
  if (!Number.isFinite(phMin) || !Number.isFinite(phMax)) return undefined;
  return { phMin, phMax };
}

/**
 * Extracts temperature range. Examples observed:
 *   "Suhu 25–28o C"
 *   "Suhu: 24-28 C"
 *   "suhu 23–27°C"
 */
function parseTempRange(raw: string): { tempMinC: number; tempMaxC: number } | undefined {
  const match = raw.match(/[Ss]uhu[\s:]*(\d+)\s*[-–—]\s*(\d+)\s*[o°]?\s*C/);
  if (!match || !match[1] || !match[2]) return undefined;
  const tempMinC = Number(match[1]);
  const tempMaxC = Number(match[2]);
  if (!Number.isFinite(tempMinC) || !Number.isFinite(tempMaxC)) return undefined;
  return { tempMinC, tempMaxC };
}

function parseWaterParameters(pemeliharaan: string | undefined): WaterParameters {
  if (!pemeliharaan) return DEFAULT_WATER_PARAMS;
  const ph = parsePhRange(pemeliharaan);
  const temp = parseTempRange(pemeliharaan);
  return {
    phMin: ph?.phMin ?? DEFAULT_WATER_PARAMS.phMin,
    phMax: ph?.phMax ?? DEFAULT_WATER_PARAMS.phMax,
    tempMinC: temp?.tempMinC ?? DEFAULT_WATER_PARAMS.tempMinC,
    tempMaxC: temp?.tempMaxC ?? DEFAULT_WATER_PARAMS.tempMaxC,
  };
}

/**
 * Heuristic care-level inference. Wider tolerance ranges and well-known
 * common-name patterns map to "beginner"; the rest is "intermediate" by
 * default. Refinements come from explicit data in Phase 3+.
 */
function inferCareLevel(params: WaterParameters, commonName: string): CareLevel {
  const phRange = params.phMax - params.phMin;
  const tempRange = params.tempMaxC - params.tempMinC;
  const beginnerNames = /(guppy|platy|molly|danio|tetra|rainbow)/i;
  if (beginnerNames.test(commonName) && phRange >= 1 && tempRange >= 3) {
    return 'beginner';
  }
  return 'intermediate';
}

const PLACEHOLDER = new Set(['-', '', 'na', 'n/a', '–', '—']);

function cleanText(value: string | undefined): string | undefined {
  if (value === undefined) return undefined;
  const trimmed = value.trim();
  if (PLACEHOLDER.has(trimmed.toLowerCase())) return undefined;
  return trimmed;
}

/**
 * Normalizes a single raw record into the canonical `FishSpecies` shape.
 * All native Indonesian ornamentals in the seed are freshwater species
 * with peaceful-to-semi-aggressive temperaments — defaults reflect that.
 */
export function normalizeSpecies(raw: RawSpeciesRecord): FishSpecies {
  const waterParameters = parseWaterParameters(raw.pemeliharaan);
  const commonName = cleanText(raw.nama_populer) ?? raw.nama_ilmiah;
  const waterType: WaterType = 'freshwater';
  const diet: Diet = 'omnivore';
  const temperament: Temperament = 'peaceful';

  return {
    id: raw.id_spesies,
    scientificName: raw.nama_ilmiah.trim(),
    commonName,
    localName: cleanText(raw.nama_lokal),
    origin: cleanText(raw.asal),
    imageUrl: cleanText(raw.imageUrl),
    description: cleanText(raw.ciri_umum),
    habitat: cleanText(raw.distribusi_habitat),
    waterType,
    diet,
    careLevel: inferCareLevel(waterParameters, commonName),
    temperament,
    maxSizeCm: parseSizeCm(raw.ukuran_maksimum),
    waterParameters,
  };
}

export function normalizeSpeciesList(raw: RawSpeciesRecord[]): FishSpecies[] {
  return raw.map(normalizeSpecies);
}
