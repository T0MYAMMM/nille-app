/**
 * Lightweight ID generator. Uses crypto when available (RN's hermes
 * provides crypto.randomUUID under the new architecture), falling back
 * to a time-prefixed random string. Sufficient for client-side IDs.
 */
export function createId(): string {
  const c =
    typeof globalThis !== 'undefined'
      ? (globalThis as { crypto?: { randomUUID?: () => string } }).crypto
      : undefined;
  if (c?.randomUUID) return c.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
