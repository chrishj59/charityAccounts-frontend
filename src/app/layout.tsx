import 'primeflex/primeflex.css';
import 'primeicons/primeicons.css';
import '~/src/styles/layout/layout.scss';
import '~/src/styles/globals.css';

import { Suspense } from 'react';

import Providers from './providers';
import PrimeSSRProvider from './prime-provider';
import { CharitatisToaster } from '~/src/components/charitatis-toaster';

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body>
        <Suspense>
          <PrimeSSRProvider>
            <Providers>{children}</Providers>
            <CharitatisToaster />
          </PrimeSSRProvider>
        </Suspense>
      </body>
    </html>
  );
}
