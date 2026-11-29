import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { APP_CONFIG } from '../constants/config';
import { auth } from './firebase';

export async function signInWithGoogleProvider(): Promise<void> {
  const provider = new GoogleAuthProvider();
  // `hd` only pre-filters Google's account picker. It is NOT security;
  // the real checks are checkUserAccess() and the Firestore rules.
  provider.setCustomParameters({
    prompt: 'select_account',
    hd: APP_CONFIG.authorizedDomain,
  });
  await signInWithPopup(auth, provider);
}

export async function signOutGoogleProvider(): Promise<void> {
  // Nothing extra on web: Firebase signOut clears the session.
}