import { APP_CONFIG } from '../constants/config';

export type RejectionReason =
  | 'missing_email'
  | 'invalid_email'
  | 'unverified_email'
  | 'unauthorized_domain';

export type DomainCheckResult =
  | { authorized: true; email: string }
  | { authorized: false; reason: RejectionReason };

interface UserIdentity {
  email?: string | null;
  emailVerified?: boolean | null;
}

/**
 * Returns the lowercase domain of an email, or null if the email is malformed.
 * Valid means: no whitespace, exactly one "@", non-empty local part and domain.
 */
export function extractDomain(email: string): string | null {
  const normalized = email.trim().toLowerCase();
  if (/\s/.test(normalized)) return null;

  const parts = normalized.split('@');
  if (parts.length !== 2) return null;

  const [local, domain] = parts;
  if (!local || !domain) return null;

  return domain;
}

/** Exact, full-domain comparison. Never substring matching. */
export function isAuthorizedDomain(
  email: string,
  authorizedDomain: string = APP_CONFIG.authorizedDomain,
): boolean {
  return extractDomain(email) === authorizedDomain.trim().toLowerCase();
}

/** Decides whether an authenticated Google/Firebase user may enter the app. */
export function checkUserAccess(
  user: UserIdentity,
  authorizedDomain: string = APP_CONFIG.authorizedDomain,
): DomainCheckResult {
  if (!user.email) return { authorized: false, reason: 'missing_email' };
  if (extractDomain(user.email) === null) {
    return { authorized: false, reason: 'invalid_email' };
  }
  if (user.emailVerified !== true) {
    return { authorized: false, reason: 'unverified_email' };
  }
  if (!isAuthorizedDomain(user.email, authorizedDomain)) {
    return { authorized: false, reason: 'unauthorized_domain' };
  }
  return { authorized: true, email: user.email.trim().toLowerCase() };
}