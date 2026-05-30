/**
 * Centralized query-key registry. Keep all keys here so cache
 * invalidation is grep-able and never stringly-typed.
 */
export const queryKeys = {
  tanks: {
    all: () => ['tanks'] as const,
    detail: (id: string) => ['tanks', id] as const,
    waterTests: (tankId: string) => ['tanks', tankId, 'water-tests'] as const,
    residents: (tankId: string) => ['tanks', tankId, 'residents'] as const,
    reminders: (tankId: string) => ['tanks', tankId, 'reminders'] as const,
    feedings: (tankId: string) => ['tanks', tankId, 'feedings'] as const,
  },
  fish: {
    all: () => ['fish'] as const,
    list: (filters?: Record<string, unknown>) =>
      filters ? (['fish', 'list', filters] as const) : (['fish', 'list'] as const),
    detail: (id: string) => ['fish', id] as const,
  },
  session: {
    current: () => ['session', 'current'] as const,
  },
} as const;
