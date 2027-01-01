'use client';
import { useEffect } from 'react';
import { client } from '~/src/lib/auth-client';
import { usePageTitle } from '~/src/lib/page-title-context';

export default function UserHome() {
  const { setTitle } = usePageTitle();
  const { data: session, isPending, error } = client.useSession();

  useEffect(() => {
    if (isPending) return;

    const displayName = isPending
      ? '....'
      : session?.user
        ? `${session.user.firstName ?? ''} ${session.user.familyName ?? ''}`.trim() ||
          session.user.name
        : 'Guest';
    setTitle(`${displayName}`);
  }, [session, isPending, setTitle]);
  if (error) {
    console.error(`error in useSession ${JSON.stringify(error, null, 2)}`);
  }
  return <div></div>;
}
