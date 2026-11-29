import { signOut } from 'firebase/auth';
import { auth } from './firebase';
import {
  signInWithGoogleProvider,
  signOutGoogleProvider,
} from './googleProvider';

export const signInWithGoogle = signInWithGoogleProvider;

export async function signOutUser(): Promise<void> {
  await signOut(auth);
  try {
    await signOutGoogleProvider();
  } catch {
    // Firebase session is already cleared; ignore native cleanup failures.
  }
}