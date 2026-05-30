import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/lib/query/keys';
import type { FeedingLog } from '@/types';

import {
  feedingRepository,
  type FeedingInput,
} from '../repositories/feedingRepository';

export function useFeedings(tankId: string) {
  return useQuery<FeedingLog[]>({
    queryKey: queryKeys.tanks.feedings(tankId),
    queryFn: () => feedingRepository.listForTank(tankId),
  });
}

export function useLatestFeeding(tankId: string) {
  return useQuery<FeedingLog | null>({
    queryKey: [...queryKeys.tanks.feedings(tankId), 'latest'] as const,
    queryFn: () => feedingRepository.latestForTank(tankId),
  });
}

export function useLogFeeding(tankId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: FeedingInput) => feedingRepository.create(input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.tanks.feedings(tankId) });
    },
  });
}
