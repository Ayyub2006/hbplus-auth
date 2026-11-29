import type { Ionicons } from '@expo/vector-icons';

export type SectionKey =
  | 'overview'
  | 'profile'
  | 'attendance'
  | 'tasks'
  | 'leave'
  | 'settings';

export const NAV_ITEMS: {
  key: SectionKey;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  { key: 'overview', label: 'Overview', icon: 'grid-outline' },
  { key: 'profile', label: 'My Profile', icon: 'person-outline' },
  { key: 'attendance', label: 'Attendance', icon: 'time-outline' },
  { key: 'tasks', label: 'My Tasks', icon: 'checkbox-outline' },
  { key: 'leave', label: 'Leave Management', icon: 'calendar-outline' },
  { key: 'settings', label: 'Settings', icon: 'settings-outline' },
];