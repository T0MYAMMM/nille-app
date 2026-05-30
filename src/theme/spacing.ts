export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 56,
} as const;

export const radii = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 18,
  '2xl': 20,
  '3xl': 28,
  pill: 999,
} as const;

export type Spacing = keyof typeof spacing;
export type Radius = keyof typeof radii;
