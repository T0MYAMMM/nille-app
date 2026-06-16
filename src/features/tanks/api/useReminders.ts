import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/lib/query/keys';
import type { Reminder } from '@/types';

import {
  reminderRepository,
  type ReminderInput,
} from '../repositories/reminderRepository';

export function useReminders(tankId: string) {
  return useQuery<Reminder[]>({
    queryKey: queryKeys.tanks.reminders(tankId),
    queryFn: () => reminderRepository.listForTank(tankId),
  });
}

export function useUpcomingReminders(limit = 20) {
  return useQuery<Reminder[]>({
    queryKey: ['reminders', 'upcoming', limit] as const,
    queryFn: () => reminderRepository.listUpcoming(limit),
  });
}

export function useCreateReminder(tankId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: ReminderInput) => reminderRepository.create(input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.tanks.reminders(tankId) });
      qc.invalidateQueries({ queryKey: ['reminders', 'upcoming'] });
    },
  });
}

export function useToggleReminder(tankId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, enabled }: { id: string; enabled: boolean }) =>
      reminderRepository.toggle(id, enabled),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.tanks.reminders(tankId) });
      qc.invalidateQueries({ queryKey: ['reminders', 'upcoming'] });
    },
  });
}

export function useAdvanceReminder(tankId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => reminderRepository.advance(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.tanks.reminders(tankId) });
      qc.invalidateQueries({ queryKey: ['reminders', 'upcoming'] });
    },
  });
}

export function useDeleteReminder(tankId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => reminderRepository.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.tanks.reminders(tankId) });
      qc.invalidateQueries({ queryKey: ['reminders', 'upcoming'] });
    },
  });
}
