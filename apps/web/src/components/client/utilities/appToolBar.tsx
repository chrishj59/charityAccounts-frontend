'use client';

import { Toolbar } from '@primereact/ui/toolbar';
import { SignOutButton } from '~/src/components/client/auth/sign-out-button';

interface AppToolbarProps {
  title: string;
}

export default function AppToolbar({ title }: AppToolbarProps) {
  const centerContent = (
    <span className=' font-bold text-primary-600 text-2xl'>
      {/* Rationes Charitatis - Authentication{' '} */}
      {title}
    </span>
  );
  return (
    <Toolbar.Root
      className='@container'
      style={{
        borderRadius: '3rem',
        padding: '0.75rem 1rem 0.75rem 1.5rem',
        backgroundImage:
          'linear-gradient(to right, var(--teal-50), var(--teal-200))',
        border: 'none',
      }}
    >
      <Toolbar.Start />
      <Toolbar.Center>{centerContent}</Toolbar.Center>
      <Toolbar.End>
        <SignOutButton />
      </Toolbar.End>
    </Toolbar.Root>
  );
}
