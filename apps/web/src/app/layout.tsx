'use client';
import type { Metadata } from 'next';
import { Inter, Geist_Mono } from 'next/font/google';
import './globals.css';
import PrimeSSRProvider from '~/src/components/prime-ssr-provider';
import { ThemeProvider } from '~/src/components/theme-provider';
import AppToolbar from '../components/client/utilities/appToolBar';
import { CharitatisToaster } from '~/src/common/charitatisToaster';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  QuerySettingsProvider,
  type FetchFn,
} from '@zenstackhq/tanstack-query/react';

import { PageTitleProvider, usePageTitle } from '~/src/lib/page-title-context';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// export const metadata: Metadata = {
//   title: 'PrimeReact + Next.js',
//   description: 'PrimeReact v11 Next.js starter',
// };

const queryClient = new QueryClient();
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className='min-h-full flex flex-col'>
        <QueryClientProvider client={queryClient}>
          <AppRouterCacheProvider>
            <ThemeProvider
              attribute='class'
              defaultTheme='system'
              enableSystem
              disableTransitionOnChange
            >
              <PrimeSSRProvider>
                <QuerySettingsProvider value={{ endpoint: '/api/model' }}>
                  <PageTitleProvider>{children}</PageTitleProvider>
                </QuerySettingsProvider>
                <CharitatisToaster />
              </PrimeSSRProvider>
            </ThemeProvider>
          </AppRouterCacheProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
