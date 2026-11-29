import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { APP_CONFIG, DEV_EXTRA_DOMAIN } from '../constants/config';
import { auth } from './firebase';

export async function signInWithGoogleProvider(): Promise<void> {
  const provider = new GoogleAuthProvider();
  // `hd` only pre-filters Google's account picker. It is NOT security;
  // the real checks are checkUserAccess() and the Firestore rules.
  // In dev with an extra test domain, skip it so Gmail accounts are selectable.
  provider.setCustomParameters({
    prompt: 'select_account',
    ...(DEV_EXTRA_DOMAIN ? {} : { hd: APP_CONFIG.authorizedDomain }),
  });
  await signInWithPopup(auth, provider);
}

export async function signOutGoogleProvider(): Promise<void> {
  // Nothing extra on web: Firebase signOut clears the session.
}