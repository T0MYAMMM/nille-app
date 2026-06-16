import { firestoreTankRepository } from './firestoreTankRepository';
import { localTankRepository } from './localTankRepository';
import type { TankRepository } from './types';

/**
 * Repository selector. Default is local-only (offline-first); set
 * `EXPO_PUBLIC_USE_FIRESTORE=true` to swap to the Firestore backend.
 *
 * In Phase 5 this will be replaced by a sync-on-write composite
 * (local write-through + background Firestore mirror).
 */
const useRemote = process.env.EXPO_PUBLIC_USE_FIRESTORE === 'true';

export const tankRepository: TankRepository = useRemote
  ? firestoreTankRepository
  : localTankRepository;

export { firestoreTankRepository, localTankRepository };
export type { TankInput, TankRepository } from './types';
