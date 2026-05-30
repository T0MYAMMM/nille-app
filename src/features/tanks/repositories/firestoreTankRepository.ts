import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';

import { getFirebaseFirestore } from '@/lib/firebase/client';
import { createId, NotFoundError } from '@/lib/repositories';
import { useSessionStore } from '@/stores';
import type { Tank, WaterType } from '@/types';

import type { TankInput, TankRepository } from './types';

type FirestoreTankDoc = {
  name: string;
  capacityLiters: number;
  waterType: WaterType;
  setupDate: string; // ISO
  notes: string | null;
  imageUrl: string | null;
};

function userTanksCollection() {
  const uid = useSessionStore.getState().user?.uid;
  if (!uid) {
    throw new Error('[firestoreTankRepository] no authenticated user');
  }
  return collection(getFirebaseFirestore(), 'users', uid, 'tanks');
}

function docToTank(id: string, data: FirestoreTankDoc): Tank {
  return {
    id,
    name: data.name,
    capacityLiters: data.capacityLiters,
    waterType: data.waterType,
    setupDate: data.setupDate,
    notes: data.notes ?? undefined,
    imageUrl: data.imageUrl ?? undefined,
  };
}

export const firestoreTankRepository: TankRepository = {
  async list(): Promise<Tank[]> {
    const snap = await getDocs(query(userTanksCollection(), orderBy('updatedAt', 'desc')));
    return snap.docs.map((d) => docToTank(d.id, d.data() as FirestoreTankDoc));
  },

  async get(id: string): Promise<Tank | null> {
    const snap = await getDoc(doc(userTanksCollection(), id));
    if (!snap.exists()) return null;
    return docToTank(snap.id, snap.data() as FirestoreTankDoc);
  },

  async create(input: TankInput): Promise<Tank> {
    const id = createId();
    const data: FirestoreTankDoc = {
      name: input.name,
      capacityLiters: input.capacityLiters,
      waterType: input.waterType,
      setupDate: input.setupDate,
      notes: input.notes ?? null,
      imageUrl: input.imageUrl ?? null,
    };
    await setDoc(doc(userTanksCollection(), id), {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docToTank(id, data);
  },

  async update(id: string, patch: Partial<TankInput>): Promise<Tank> {
    const ref = doc(userTanksCollection(), id);
    const existing = await getDoc(ref);
    if (!existing.exists()) throw new NotFoundError('Tank', id);

    await updateDoc(ref, {
      ...patch,
      updatedAt: serverTimestamp(),
    });

    const next = await getDoc(ref);
    return docToTank(next.id, next.data() as FirestoreTankDoc);
  },

  async delete(id: string): Promise<void> {
    const ref = doc(userTanksCollection(), id);
    const existing = await getDoc(ref);
    if (!existing.exists()) throw new NotFoundError('Tank', id);
    await deleteDoc(ref);
  },
};
