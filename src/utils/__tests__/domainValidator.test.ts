import { describe, expect, it } from '@jest/globals';

import {
  checkUserAccess,
  extractDomain,
  isAuthorizedDomain,
} from '../domainValidator';

describe('isAuthorizedDomain', () => {
  it.each([
    'employee@hbplus.fit',
    'admin@hbplus.fit',
    'EMPLOYEE@HBPLUS.FIT',
    '  employee@hbplus.fit  ',
  ])('allows %s', (email) => {
    expect(isAuthorizedDomain(email)).toBe(true);
  });

  it.each([
    'employee@gmail.com',
    'employee@yahoo.com',
    'employee@fakehbplus.fit',
    'employee@hbplus.fit.example.com',
    'employee@sub.hbplus.fit',
    'employee@hbplus.fit.',
    'hbplus.fit@gmail.com',
    'a@b@hbplus.fit',
    'employee@',
    '@hbplus.fit',
    'employee hbplus.fit',
    'em ployee@hbplus.fit',
    '',
  ])('rejects "%s"', (email) => {
    expect(isAuthorizedDomain(email)).toBe(false);
  });
});

describe('extractDomain', () => {
  it('lowercases and returns the domain', () => {
    expect(extractDomain('A@HBPlus.Fit')).toBe('hbplus.fit');
  });
  it('returns null for malformed input', () => {
    expect(extractDomain('nope')).toBeNull();
  });
});

describe('checkUserAccess', () => {
  it('authorizes a verified hbplus.fit user', () => {
    expect(
      checkUserAccess({ email: 'Employee@hbplus.fit', emailVerified: true }),
    ).toEqual({ authorized: true, email: 'employee@hbplus.fit' });
  });

  it('rejects an unverified hbplus.fit user', () => {
    expect(
      checkUserAccess({ email: 'employee@hbplus.fit', emailVerified: false }),
    ).toEqual({ authorized: false, reason: 'unverified_email' });
  });

  it('treats a missing verified flag as unverified', () => {
    expect(checkUserAccess({ email: 'employee@hbplus.fit' })).toEqual({
      authorized: false,
      reason: 'unverified_email',
    });
  });

  it('rejects a verified gmail user', () => {
    expect(
      checkUserAccess({ email: 'employee@gmail.com', emailVerified: true }),
    ).toEqual({ authorized: false, reason: 'unauthorized_domain' });
  });

  it('rejects lookalike domains', () => {
    for (const email of ['e@fakehbplus.fit', 'e@hbplus.fit.example.com']) {
      expect(checkUserAccess({ email, emailVerified: true }).authorized).toBe(
        false,
      );
    }
  });

  it('rejects missing and invalid emails', () => {
    expect(checkUserAccess({ email: null, emailVerified: true })).toEqual({
      authorized: false,
      reason: 'missing_email',
    });
    expect(checkUserAccess({ email: 'garbage', emailVerified: true })).toEqual({
      authorized: false,
      reason: 'invalid_email',
    });
  });
});