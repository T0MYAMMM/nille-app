import type { WaterParameters } from '@/types';

/**
 * Domain-specific formatters. These wrap pure utilities with business
 * vocabulary — keep React-free so they're trivially unit-testable.
 */

export function formatPhRange(params: WaterParameters): string {
  return `${params.phMin.toFixed(1)} – ${params.phMax.toFixed(1)}`;
}

export function formatTempRange(params: WaterParameters): string {
  return `${params.tempMinC}–${params.tempMaxC}°C`;
}

export function formatTankSize(liters: number): string {
  if (liters >= 1000) return `${(liters / 1000).toFixed(1)}k L`;
  return `${liters} L`;
}

export function formatRelativeDays(isoDate: string, now: Date = new Date()): string {
  const target = new Date(isoDate).getTime();
  const diffDays = Math.round((target - now.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'today';
  if (diffDays === 1) return 'tomorrow';
  if (diffDays === -1) return 'yesterday';
  if (diffDays > 0) return `in ${diffDays} days`;
  return `${Math.abs(diffDays)} days ago`;
}
