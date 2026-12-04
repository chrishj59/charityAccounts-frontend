'use client';

import { Toolbar } from '@primereact/ui/toolbar';
import React from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main>
      <Toolbar.Root
        className='shadow-2 mr-3 ml-3'
        style={{
          borderRadius: '3rem',
          backgroundImage:
            'linear-gradient(to right, var(--p-teal-50), var(--p-teal-200))',
        }}
      >
        <Toolbar.Center>
          <span className='font-bold text-2xl'>
            Rationes Charitatis - Authentication
          </span>
        </Toolbar.Center>
      </Toolbar.Root>
      {children}
    </main>
  );
}
