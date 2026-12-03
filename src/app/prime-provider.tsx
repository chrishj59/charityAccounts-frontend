'use client';
import { PrimeReactProvider } from '@primereact/core/config';
import { PrimeReactStyleSheet } from '@primereact/core/stylesheet';
import { useServerInsertedHTML } from 'next/navigation';
import * as React from 'react';
import Material from '@primeuix/themes/material';

const styledStyleSheet = new PrimeReactStyleSheet();

export default function PrimeSSRProvider({
  children,
}: Readonly<{ children?: React.ReactNode }>) {
  useServerInsertedHTML(() => {
    const styleElements = styledStyleSheet.getAllElements();
    styledStyleSheet.clear();
    return <>{styleElements}</>;
  });

  return (
    <PrimeReactProvider
      theme={{ preset: Material }}
      license={process.env.NEXT_PUBLIC_PRIMEREACT_LICENSE}
      stylesheet={styledStyleSheet}
    >
      {children}
    </PrimeReactProvider>
  );
}
