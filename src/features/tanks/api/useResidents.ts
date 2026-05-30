import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/lib/query/keys';
import type { TankResident } from '@/types';

import {
  residentRepository,
  type ResidentInput,
} from '../repositories/residentRepository';

export function useResidents(tankId: string) {
  return useQuery<TankResident[]>({
    queryKey: queryKeys.tanks.residents(tankId),
    queryFn: () => residentRepository.listForTank(tankId),
  });
}

export function useAddResident(tankId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: ResidentInput) => residentRepository.create(input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.tanks.residents(tankId) });
    },
  });
}

export function useRemoveResident(tankId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => residentRepository.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.tanks.residents(tankId) });
    },
  });
}
