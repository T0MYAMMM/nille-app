import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/lib/query/keys';
import type { WaterTest } from '@/types';

import {
  waterTestRepository,
  type WaterTestInput,
} from '../repositories/waterTestRepository';

export function useWaterTests(tankId: string) {
  return useQuery<WaterTest[]>({
    queryKey: queryKeys.tanks.waterTests(tankId),
    queryFn: () => waterTestRepository.listForTank(tankId),
  });
}

export function useCreateWaterTest(tankId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: WaterTestInput) => waterTestRepository.create(input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.tanks.waterTests(tankId) });
    },
  });
}

export function useDeleteWaterTest(tankId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => waterTestRepository.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.tanks.waterTests(tankId) });
    },
  });
}
