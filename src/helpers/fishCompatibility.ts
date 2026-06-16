import type { FishSpecies, Tank, WaterParameters } from '@/types';

export type CompatibilityVerdict = 'compatible' | 'caution' | 'incompatible';

export type CompatibilityReport = {
  verdict: CompatibilityVerdict;
  score: number; // 0-100, higher = better fit
  reasons: string[];
};

function rangeOverlap(a: [number, number], b: [number, number]): number {
  const [aMin, aMax] = a;
  const [bMin, bMax] = b;
  const lo = Math.max(aMin, bMin);
  const hi = Math.min(aMax, bMax);
  return Math.max(0, hi - lo);
}

function rangeWidth(r: [number, number]): number {
  return Math.max(0, r[1] - r[0]);
}

/**
 * Computes a tank ↔ species compatibility verdict considering water
 * type, parameter overlap (pH + temperature), and tank size headroom.
 *
 * Pure function — no DB or React imports — so it's trivially testable
 * and safe to call inside `useMemo` from any consumer.
 */
export function evaluateSpeciesForTank(
  species: FishSpecies,
  tank: Tank,
  tankParams?: WaterParameters,
): CompatibilityReport {
  const reasons: string[] = [];
  let score = 100;

  if (species.waterType !== tank.waterType) {
    return {
      verdict: 'incompatible',
      score: 0,
      reasons: [`Species requires ${species.waterType}; tank is ${tank.waterType}.`],
    };
  }

  if (species.minTankLiters && tank.capacityLiters < species.minTankLiters) {
    const shortfall = species.minTankLiters - tank.capacityLiters;
    score -= Math.min(60, (shortfall / species.minTankLiters) * 80);
    reasons.push(
      `Tank is ${shortfall.toFixed(0)} L below the ${species.minTankLiters} L minimum.`,
    );
  }

  if (tankParams) {
    const phOverlap = rangeOverlap(
      [species.waterParameters.phMin, species.waterParameters.phMax],
      [tankParams.phMin, tankParams.phMax],
    );
    const phWidth = Math.max(
      rangeWidth([species.waterParameters.phMin, species.waterParameters.phMax]),
      0.1,
    );
    const phCoverage = phOverlap / phWidth;
    if (phCoverage < 0.5) {
      score -= (1 - phCoverage) * 35;
      reasons.push('pH range overlaps poorly with the tank.');
    }

    const tempOverlap = rangeOverlap(
      [species.waterParameters.tempMinC, species.waterParameters.tempMaxC],
      [tankParams.tempMinC, tankParams.tempMaxC],
    );
    const tempWidth = Math.max(
      rangeWidth([species.waterParameters.tempMinC, species.waterParameters.tempMaxC]),
      1,
    );
    const tempCoverage = tempOverlap / tempWidth;
    if (tempCoverage < 0.5) {
      score -= (1 - tempCoverage) * 35;
      reasons.push('Temperature range overlaps poorly with the tank.');
    }
  }

  const rounded = Math.max(0, Math.round(score));
  const verdict: CompatibilityVerdict =
    rounded >= 75 ? 'compatible' : rounded >= 45 ? 'caution' : 'incompatible';
  if (reasons.length === 0) reasons.push('All checked parameters align.');

  return { verdict, score: rounded, reasons };
}
