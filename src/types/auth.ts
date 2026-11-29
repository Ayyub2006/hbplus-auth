export type AuthStatus = 'loading' | 'unauthenticated' | 'authorized';

export interface AppUser {
    uid: string;
    name: string;
    email: string;
    photoURL: string | null;
}