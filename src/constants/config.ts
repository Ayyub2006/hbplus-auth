export const APP_CONFIG = {
  appName: 'HB+',
  authorizedDomain: 'hbplus.fit',
  unauthorizedMessage:
    'Access restricted. Please login using your official domain email.',
} as const;

export const FIREBASE_CONFIG = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

export const GOOGLE_WEB_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;

/** True only when every required public Firebase value is present. */
export const isFirebaseConfigured = Object.values(FIREBASE_CONFIG).every(
  (v) => typeof v === 'string' && v.length > 0,
);

/** DEV ONLY. Always '' in production builds, where __DEV__ is false. */
export const DEV_EXTRA_DOMAIN = __DEV__
  ? (process.env.EXPO_PUBLIC_DEV_EXTRA_DOMAIN ?? '').trim().toLowerCase()
  : '';