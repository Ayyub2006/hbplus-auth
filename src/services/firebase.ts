import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, type Auth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { Platform } from 'react-native';
import { FIREBASE_CONFIG, isFirebaseConfigured } from '../constants/config';

if (!isFirebaseConfigured) {
  console.error(
    'Firebase is not configured. Copy .env.example to .env, fill in the values, and restart with `npx expo start -c`.',
  );
}

export const app = getApps().length ? getApp() : initializeApp(FIREBASE_CONFIG);

function createAuth(): Auth {
  if (Platform.OS === 'web') return getAuth(app);
  try {
    // Metro resolves 'firebase/auth' to Firebase's React Native bundle, which
    // exports getReactNativePersistence at runtime. TypeScript only sees the web
    // typings, so this one function is loaded through require().
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { getReactNativePersistence } = require('firebase/auth') as {
      getReactNativePersistence: (storage: typeof AsyncStorage) => never;
    };
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    // initializeAuth throws if already initialized (e.g. Fast Refresh).
    return getAuth(app);
  }
}

export const auth = createAuth();
export const db = getFirestore(app);