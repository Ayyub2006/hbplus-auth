export type AuthStatus = 'initializing' | 'unauthenticated' | 'authorized';

export interface AppUser {
  uid: string;
  name: string;
  email: string;
  photoURL: string | null;
}

export interface AuthContextValue {
  status: AuthStatus;
  user: AppUser | null;
  error: string | null;
  busy: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  clearError: () => void;
}