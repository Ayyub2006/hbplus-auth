import { onAuthStateChanged } from 'firebase/auth';
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { APP_CONFIG, DEV_EXTRA_DOMAIN } from '../constants/config';
import { signInWithGoogle, signOutUser } from '../services/authService';
import { auth } from '../services/firebase';
import { syncUserProfile } from '../services/userService';
import type { AppUser, AuthContextValue, AuthStatus } from '../types/auth';
import { checkUserAccess, isAuthorizedDomain } from '../utils/domainValidator';
import { mapAuthError, SESSION_EXPIRED_MESSAGE } from '../utils/errorHandler';

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>('initializing');
  const [user, setUser] = useState<AppUser | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [validating, setValidating] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const signInInFlight = useRef(false); // blocks repeated clicks
  const userInitiatedSignOut = useRef(false);
  const wasAuthorized = useRef(false);
  const validationId = useRef(0); // ignores stale async results

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      const id = ++validationId.current;

      // ---- No Firebase session ----
      if (!fbUser) {
        if (wasAuthorized.current && !userInitiatedSignOut.current) {
          setError(SESSION_EXPIRED_MESSAGE);
        }
        wasAuthorized.current = false;
        userInitiatedSignOut.current = false;
        setUser(null);
        setStatus('unauthenticated');
        setValidating(false);
        return;
      }

      // ---- Domain + verified-email gate ----
      setValidating(true);
      const identity = {
        email: fbUser.email,
        emailVerified: fbUser.emailVerified,
      };
      let access = checkUserAccess(identity);

      // DEV ONLY: optional second domain for testing. '' in production.
      if (
        !access.authorized &&
        access.reason === 'unauthorized_domain' &&
        DEV_EXTRA_DOMAIN
      ) {
        access = checkUserAccess(identity, DEV_EXTRA_DOMAIN);
      }

      if (!access.authorized) {
        // Reject: no profile, session destroyed, user stays on Login.
        setUser(null);
        setStatus('unauthenticated');
        setError(APP_CONFIG.unauthorizedMessage);
        try {
          await signOutUser();
        } catch (e) {
          setError(mapAuthError(e));
        }
        setValidating(false);
        return;
      }

      const appUser: AppUser = {
        uid: fbUser.uid,
        name: fbUser.displayName?.trim() || access.email,
        email: access.email,
        photoURL: fbUser.photoURL,
      };

      // Real company users must have a Firestore profile. The dev-only extra
      // domain skips this, because the rules correctly deny non-hbplus.fit users.
      if (isAuthorizedDomain(access.email)) {
        try {
          await syncUserProfile(appUser);
        } catch (e) {
          if (__DEV__) console.warn('Profile sync failed:', e);
          setUser(null);
          setStatus('unauthenticated');
          setError('We could not load your profile. Please try again.');
          try {
            await signOutUser();
          } catch {
            // cleanup failure is non-fatal here
          }
          setValidating(false);
          return;
        }
      }

      if (id !== validationId.current) return; // a newer auth event took over
      wasAuthorized.current = true;
      setUser(appUser);
      setError(null);
      setStatus('authorized');
      setValidating(false);
    });

    return unsubscribe;
  }, []);

  const signIn = useCallback(async () => {
    if (signInInFlight.current) return;
    signInInFlight.current = true;
    setSigningIn(true);
    setError(null);
    try {
      await signInWithGoogle();
      // Validation happens in onAuthStateChanged, never here.
    } catch (e) {
      setError(mapAuthError(e));
    } finally {
      signInInFlight.current = false;
      setSigningIn(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    userInitiatedSignOut.current = true;
    setLoggingOut(true);
    try {
      await signOutUser();
    } catch (e) {
      setError(mapAuthError(e));
    } finally {
      setLoggingOut(false);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      user,
      error,
      busy: signingIn || validating || loggingOut,
      signIn,
      signOut,
      clearError,
    }),
    [status, user, error, signingIn, validating, loggingOut, signIn, signOut, clearError],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}