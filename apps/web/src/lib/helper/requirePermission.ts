import 'server-only';
import { headers } from 'next/headers';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { auth } from '~/src/lib/auth';
import { logError } from './logError';

// Deduped per request, so you can call it from layouts/pages freely

const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);

const isSiteAdmin = (role?: string | null) =>
  role
    ?.split(',')
    .map((r) => r.trim())
    .includes('admin') ?? false;

export async function requirePermission(permissions: Record<string, string[]>) {
  const session = await getSession();
  if (!session) redirect('/sign-in');

  // 1. Site admin bypasses org-level checks
  if (isSiteAdmin(session.user.role)) return session;

  // 2. Otherwise require org membership + permission
  if (session.session.activeOrganizationId) {
    try {
      const res = await auth.api.hasPermission({
        headers: await headers(),
        body: { permissions },
      });
      if (res?.success) return session;
    } catch (e) {
      // hasPermission throws an APIError if there's no active org / membership
      console.error('hasPermission failed', e);
      logError('hasPermission failed', e);
    }
    redirect('/secure/unauthorised');
  }
}
