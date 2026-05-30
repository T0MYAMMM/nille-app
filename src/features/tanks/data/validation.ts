import { z } from 'zod';

export const tankFormSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(60),
  capacityLiters: z
    .number({ invalid_type_error: 'Enter a number' })
    .positive('Must be greater than 0')
    .max(10_000),
  waterType: z.enum(['freshwater', 'brackish', 'saltwater']),
  setupDate: z.string().min(1, 'Pick a setup date'),
  notes: z.string().max(500).optional(),
  imageUrl: z.string().url().optional(),
});
export type TankFormValues = z.infer<typeof tankFormSchema>;

export const waterTestFormSchema = z.object({
  measuredAt: z.string().min(1),
  ph: z.number().min(0).max(14).optional(),
  temperatureC: z.number().min(-10).max(60).optional(),
  ammonia: z.number().min(0).max(100).optional(),
  nitrite: z.number().min(0).max(100).optional(),
  nitrate: z.number().min(0).max(500).optional(),
  notes: z.string().max(500).optional(),
});
export type WaterTestFormValues = z.infer<typeof waterTestFormSchema>;

export const reminderFormSchema = z.object({
  kind: z.enum(['feeding', 'water-change', 'water-test', 'medication']),
  title: z.string().trim().min(1, 'Title is required').max(80),
  cadenceHours: z
    .number({ invalid_type_error: 'Enter a number' })
    .int()
    .positive('Must be greater than 0')
    .max(24 * 365),
  nextDueAt: z.string().min(1),
});
export type ReminderFormValues = z.infer<typeof reminderFormSchema>;
