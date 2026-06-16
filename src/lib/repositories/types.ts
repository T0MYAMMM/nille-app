/**
 * Repository contract. Every feature exposes a Repository<T, TInput>
 * implementation per backend (local Drizzle, remote Firestore, etc.)
 * so the UI/query layer never imports a specific data source directly.
 *
 * Selecting the active backend happens in one place per feature
 * (e.g. tanks/repositories/index.ts) — usually env- or flag-driven.
 */
export interface Repository<T, TInput> {
  list(): Promise<T[]>;
  get(id: string): Promise<T | null>;
  create(input: TInput): Promise<T>;
  update(id: string, patch: Partial<TInput>): Promise<T>;
  delete(id: string): Promise<void>;
}

/**
 * Thrown when a `get` / `update` / `delete` target is missing.
 * Repositories return `null` from `get`; mutations throw this so
 * callers can branch on a typed error.
 */
export class NotFoundError extends Error {
  constructor(entity: string, id: string) {
    super(`${entity} not found: ${id}`);
    this.name = 'NotFoundError';
  }
}
