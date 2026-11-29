export const CANCELLED_CODE = 'app/cancelled';

export function createCancelledError(): Error {
  return Object.assign(new Error('Sign-in cancelled'), { code: CANCELLED_CODE });
}

const MESSAGES = {
  cancelled: 'Sign-in was cancelled. Please try again.',
  network: 'No internet connection. Check your network and try again.',
  popupBlocked: 'The sign-in popup was blocked. Allow popups for this site and try again.',
  config: 'Sign-in is not configured correctly. Please contact the administrator.',
  expired: 'Your session has expired. Please sign in again.',
  generic: 'Something went wrong while signing in. Please try again.',
} as const;

export const SESSION_EXPIRED_MESSAGE = MESSAGES.expired;

/** Maps any thrown value to a safe, user-friendly message. Never exposes raw errors. */
export function mapAuthError(error: unknown): string {
  const code = (error as { code?: string } | null)?.code ?? '';

  switch (code) {
    case CANCELLED_CODE:
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return MESSAGES.cancelled;
    case 'auth/network-request-failed':
      return MESSAGES.network;
    case 'auth/popup-blocked':
      return MESSAGES.popupBlocked;
    case 'auth/invalid-api-key':
    case 'auth/configuration-not-found':
    case 'auth/operation-not-allowed':
    case 'auth/unauthorized-domain':
    case 'auth/invalid-credential':
      return MESSAGES.config;
    case 'auth/user-token-expired':
    case 'auth/id-token-expired':
      return MESSAGES.expired;
    default:
      if (__DEV__) console.warn('Unmapped auth error:', error);
      return MESSAGES.generic;
  }
}