import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import type { AppUser } from '../types/auth';
import { db } from './firebase';

/** Creates the profile on first login, otherwise refreshes lastLoginAt. Call only after authorization. */
export async function syncUserProfile(user: AppUser): Promise<void> {
  const ref = doc(db, 'users', user.uid);
  const snap = await getDoc(ref);

  if (snap.exists()) {
    await updateDoc(ref, {
      name: user.name,
      photoURL: user.photoURL,
      lastLoginAt: serverTimestamp(),
    });
  } else {
    await setDoc(ref, {
      uid: user.uid,
      name: user.name,
      email: user.email,
      photoURL: user.photoURL,
      role: 'user', // fixed default; privileged roles come only from a trusted backend
      createdAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
    });
  }
}