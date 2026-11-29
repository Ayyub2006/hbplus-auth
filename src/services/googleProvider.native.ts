import {
  GoogleSignin,
  isErrorWithCode,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { GoogleAuthProvider, signInWithCredential } from 'firebase/auth';
import { GOOGLE_WEB_CLIENT_ID } from '../constants/config';
import { createCancelledError } from '../utils/errorHandler';
import { auth } from './firebase';

type SignInResult = {
  type?: string;
  data?: { idToken?: string | null };
  idToken?: string | null;
};

let configured = false;
function configure() {
  if (configured) return;
  if (!GOOGLE_WEB_CLIENT_ID) {
    throw Object.assign(new Error('Missing web client ID'), {
      code: 'auth/configuration-not-found',
    });
  }
  GoogleSignin.configure({ webClientId: GOOGLE_WEB_CLIENT_ID });
  configured = true;
}

export async function signInWithGoogleProvider(): Promise<void> {
  configure();
  try {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    // The return shape differs between library versions, so handle both.
    const result = (await GoogleSignin.signIn()) as unknown as SignInResult;
    if (result.type === 'cancelled') throw createCancelledError();

    const idToken = result.data?.idToken ?? result.idToken;
    if (!idToken) throw new Error('No ID token returned');

    await signInWithCredential(auth, GoogleAuthProvider.credential(idToken));
  } catch (error) {
    if (isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_CANCELLED) {
      throw createCancelledError();
    }
    throw error;
  }
}

export async function signOutGoogleProvider(): Promise<void> {
  configure();
  await GoogleSignin.signOut(); // so the account picker shows again next time
}