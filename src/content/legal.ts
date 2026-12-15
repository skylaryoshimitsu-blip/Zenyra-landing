import terms from './legal/terms.md?raw';
import privacy from './legal/privacy.md?raw';

/**
 * Bump this whenever terms.md or privacy.md changes. Every acceptance record
 * (bookings, audit unlocks) stores the version the visitor agreed to.
 */
export const LEGAL_VERSION = '2026-12-15';
export const LEGAL_EFFECTIVE = 'December 15, 2026';

export const legalDocs = {
  terms: { title: 'Terms of Service and Platform Agreement', path: '/terms', body: terms },
  privacy: { title: 'Privacy Policy', path: '/privacy', body: privacy },
} as const;

export type LegalDocKey = keyof typeof legalDocs;
