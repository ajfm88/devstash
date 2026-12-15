/** The sample account prisma/seed.ts creates. Its password may be public, so nobody signed in to it may lock others out or publish anonymously. */
export const DEMO_USER_EMAIL = 'demo@devstash.io';

export const DEMO_ACCOUNT_ERROR = 'This is turned off on the shared demo account.';

export const DEMO_SHARING_ERROR =
  'Sharing is turned off on the demo account. Sign in with your own account to share.';

export function isDemoUser(email: string | null | undefined): boolean {
  return email?.toLowerCase() === DEMO_USER_EMAIL;
}

/** True when the demo account asks for anything other than Private. */
export function isDemoSharing(email: string | null | undefined, visibility: string | undefined): boolean {
  return isDemoUser(email) && visibility !== undefined && visibility !== 'PRIVATE';
}
