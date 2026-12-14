import { ActivityType, type ActivitiesOptions } from 'discord.js';

export const Colors = {
  error: 0xeb4034,
  warn: 0xfcd44f,
  success: 0x10b77f,
  info: 0xa4bf8d
} as const;

/** Discord does not allow timeouts longer than 28 days. */
export const MAX_TIMEOUT_MS = 28 * 24 * 60 * 60 * 1000;

/** Discord limits audit-log reasons to 512 characters. */
export const MAX_REASON_LENGTH = 500;

export const PRESENCE_INTERVAL_MS = 30_000;

export const PRESENCE_ACTIVITIES: ActivitiesOptions[] = [
  { name: 'over the server', type: ActivityType.Watching },
  { name: 'out for commands', type: ActivityType.Watching },
  { name: 'out for staff apps', type: ActivityType.Watching },
  { name: 'commands', type: ActivityType.Listening }
];
