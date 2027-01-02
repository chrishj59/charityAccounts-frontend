'use client';

import { useRouter } from 'next/navigation';
import { signOut } from '~/src/lib/auth-client';
import { Button } from '@primereact/ui/button';

export function SignOutButton() {
  const router = useRouter();

  async function handleSignOut() {
    const { error } = await signOut();
    if (error) return;
    router.replace('/sign-in');
    router.refresh();
  }

  return (
    <Button type='button' onClick={handleSignOut}>
      Sign out
    </Button>
  );
}
