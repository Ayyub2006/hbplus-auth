import { Platform } from 'react-native';
export const colors = {
  navy: '#0B2545',
  navyLight: '#13315C',
  background: '#F3F4F6',
  surface: '#FFFFFF',
  border: '#E5E7EB',
  text: '#111827',
  textMuted: '#4B5563',
  danger: '#B91C1C',
  dangerBg: '#FEF2F2',
  dangerBorder: '#FECACA',
  focus: '#2563EB',
    success: '#166534',
  successBg: '#F0FDF4',
  successBorder: '#BBF7D0',
    navySoft: '#E8EEF7',
} as const;

export const radius = { sm: 8, md: 12 } as const;
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;
/** Subtle card shadow: iOS shadow props, Android elevation, CSS box-shadow on web. */
export const shadow = Platform.select({
  ios: {
    shadowColor: '#0B2545',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  android: { elevation: 2 },
  web: { boxShadow: '0 1px 3px rgba(11, 37, 69, 0.08)' },
  default: {},
}) as object;

/** Smooth hover/focus transitions on web. No-op on native. */
export const webTransition = Platform.select({
  web: {
    transitionProperty: 'background-color, border-color, box-shadow, transform',
    transitionDuration: '150ms',
    transitionTimingFunction: 'ease-out',
  },
  default: {},
}) as object;
