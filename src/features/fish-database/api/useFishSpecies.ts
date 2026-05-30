import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/lib/query/keys';
import type { FishSpecies } from '@/types';

import { fishSpeciesRepository } from '../repositories';
import type { FishFilters } from '../repositories/types';

export function useFishList(filters?: FishFilters) {
  return useQuery<FishSpecies[]>({
    queryKey: queryKeys.fish.list(filters as Record<string, unknown> | undefined),
    queryFn: () => fishSpeciesRepository.list(filters),
  });
}

export function useFishSpecies(id: string | undefined) {
  return useQuery<FishSpecies | null>({
    queryKey: id ? queryKeys.fish.detail(id) : queryKeys.fish.detail('__none__'),
    queryFn: () => (id ? fishSpeciesRepository.get(id) : Promise.resolve(null)),
    enabled: Boolean(id),
  });
}
