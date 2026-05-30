/**
 * Tiny `className` joiner — concatenates truthy values, dedupes whitespace.
 * Pure: import from anywhere without side effects.
 */
export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
}
