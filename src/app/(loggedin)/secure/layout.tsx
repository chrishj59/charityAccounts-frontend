import { headers } from 'next/headers';
import { Suspense } from 'react';
import { any } from 'zod/mini';
import AppToolbar from '~/src/components/client/utilities/appToolBar';
import SideBarMenuResponsive from '~/src/components/client/utilities/sidebarMenu';
import { PageTitleProvider } from '~/src/lib/page-title-context';

interface LoggedinLayoutProps {
  children: React.ReactNode;
}

export default async function LoggedinLayout({
  children,
}: LoggedinLayoutProps) {
  const centerContent = (
    <span className=' font-bold text-primary-600 text-2xl'>
      Rationes Charitatis - Authentication{' '}
    </span>
  );

  return (
    <main>
      <AppToolbar title='Rationes Charitatis - Charity Accounting' />
      <PageTitleProvider>
        <SideBarMenuResponsive children={children} />
      </PageTitleProvider>
    </main>
  );
}
