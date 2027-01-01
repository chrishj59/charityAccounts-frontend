import { Metadata } from 'next';
import { NextRequest } from 'next/server';
import { auth } from '~/src/lib/auth';
import { headers } from 'next/headers';
import { requireOrgAdminRole } from '~/src/lib/helper/guards';
import { redirect, RedirectType } from 'next/navigation';
import { getServerSession } from '~/src/lib/session';
export const metadata: Metadata = {
  title: 'Create GL account',
};

export default async function NewGlAccountPage(req: NextRequest) {
  requireOrgAdminRole(['tenantAdmin', 'owner']);
  const session = await getServerSession();

  if (!session) {
    redirect('/secure/unauthorised', RedirectType.replace);
  }

  return <div>new GL account page</div>;
}
