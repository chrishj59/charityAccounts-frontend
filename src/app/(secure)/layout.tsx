import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { redirect, RedirectType } from 'next/navigation';

import MainToolbar from '~/src/components/client/utilities/main-toolbar';
import SidebarMenu from '~/src/components/client/utilities/sidebar-menu';
import { auth } from '~/src/lib/auth';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const metadata: Metadata = {
  title: 'Rationes Charitatis - Accounting',

  description:
    'Charity and restricted fund accounting including VAT returns via MTD',

  robots: { index: true, follow: true },

  openGraph: {
    type: 'website',
    title: 'Rationes Charitatis Accounting',
    url: 'https://www.primefaces.org/apollo-react',
    description: 'Charity and restricted fund accounting in accordance in SORP',
    images: ['https://www.rationes-charitatis/images/economy.svg'],
    ttl: 604800,
  },

  icons: {
    icon: '/app/favicon.ico',
  },
};

export default async function SecureLayout({ children }: MainLayoutProps) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect('/sign-in', RedirectType.replace);
  }

  return (
    <main>
      <MainToolbar title={`Rationes Charitatis - ${session.user.name}`} />
      <SidebarMenu>{children}</SidebarMenu>
    </main>
  );
}

export const viewport = {
  initialScale: 1,
  width: 'device-width',
};
