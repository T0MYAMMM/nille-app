import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/lib/query/keys';
import type { Tank } from '@/types';

import { tankRepository, type TankInput } from '../repositories';

export function useTanks() {
  return useQuery<Tank[]>({
    queryKey: queryKeys.tanks.all(),
    queryFn: () => tankRepository.list(),
  });
}

export function useTank(id: string | undefined) {
  return useQuery<Tank | null>({
    queryKey: id ? queryKeys.tanks.detail(id) : queryKeys.tanks.detail('__none__'),
    queryFn: () => (id ? tankRepository.get(id) : Promise.resolve(null)),
    enabled: Boolean(id),
  });
}

export function useCreateTank() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: TankInput) => tankRepository.create(input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.tanks.all() });
    },
  });
}

export function useUpdateTank() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<TankInput> }) =>
      tankRepository.update(id, patch),
    onSuccess: (tank) => {
      qc.invalidateQueries({ queryKey: queryKeys.tanks.all() });
      qc.setQueryData(queryKeys.tanks.detail(tank.id), tank);
    },
  });
}

export function useDeleteTank() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => tankRepository.delete(id),
    onSuccess: (_void, id) => {
      qc.invalidateQueries({ queryKey: queryKeys.tanks.all() });
      qc.removeQueries({ queryKey: queryKeys.tanks.detail(id) });
    },
  });
}
