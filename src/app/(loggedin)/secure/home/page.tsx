import { headers } from 'next/headers';
import { redirect, RedirectType } from 'next/navigation';
import { Suspense } from 'react';
import UserHome from '~/src/components/client/userHome';

import { auth } from '~/src/lib/auth';
export const instant = false;

export default async function SecureHome() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect('/sign-in', RedirectType.replace);
  }

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <UserHome />
      </Suspense>
    </div>
  );
}
