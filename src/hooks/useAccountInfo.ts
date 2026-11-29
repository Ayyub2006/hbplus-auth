import { useMemo } from 'react';
import { auth } from '../services/firebase';

export interface AccountInfo {
  emailVerified: boolean;
  provider: string;
  createdAt: string | null;
  lastSignIn: string | null;
}

export function formatDate(value: string | null): string {
  if (!value) return 'Not available';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? 'Not available' : d.toLocaleString();
}

/** Reads (never writes) details of the current Firebase session. */
export function useAccountInfo(): AccountInfo {
  return useMemo(() => {
    const u = auth.currentUser;
    const providerId = u?.providerData[0]?.providerId ?? '';
    return {
      emailVerified: u?.emailVerified === true,
      provider: providerId === 'google.com' ? 'Google' : providerId || 'Not available',
      createdAt: u?.metadata.creationTime ?? null,
      lastSignIn: u?.metadata.lastSignInTime ?? null,
    };
  }, []);
}