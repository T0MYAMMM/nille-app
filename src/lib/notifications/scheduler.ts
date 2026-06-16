import * as Notifications from 'expo-notifications';

import type { Reminder } from '@/types';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function ensureNotificationPermissions(): Promise<boolean> {
  const { status } = await Notifications.getPermissionsAsync();
  if (status === 'granted') return true;
  const request = await Notifications.requestPermissionsAsync();
  return request.status === 'granted';
}

export async function scheduleReminder(reminder: Reminder): Promise<string | null> {
  const dueMs = new Date(reminder.nextDueAt).getTime();
  const seconds = Math.max(1, Math.round((dueMs - Date.now()) / 1000));
  return Notifications.scheduleNotificationAsync({
    identifier: `reminder-${reminder.id}`,
    content: {
      title: reminder.title,
      body: `Tap to mark this ${reminder.kind.replace('-', ' ')} done.`,
      data: { reminderId: reminder.id, tankId: reminder.tankId },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds,
      repeats: false,
    },
  });
}

export async function cancelReminder(reminderId: string): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(`reminder-${reminderId}`);
}

export async function rescheduleReminder(reminder: Reminder): Promise<void> {
  await cancelReminder(reminder.id);
  if (reminder.enabled) {
    await scheduleReminder(reminder);
  }
}
