import 'server-only';
import { cache } from 'react';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { auth } from '~/src/lib/auth';
import { SITE_ADMIN_ROLES } from '@rationes/auth/roles';

const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);

export async function requireSiteAdmin() {
  const session = await getSession();
  if (!session) redirect('/sign-in');
  const roles = session.user.role?.split(',').map((r) => r.trim()) ?? [];
  if (!roles.some((r) => SITE_ADMIN_ROLES.includes(r))) {
    redirect('/secure/unauthorised');
  }
  return session;
}
