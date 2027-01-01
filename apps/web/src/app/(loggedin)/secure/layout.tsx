import { Suspense } from 'react';
import AppToolbar from '~/src/components/client/utilities/appToolBar';
import SideBarMenuResponsive from '~/src/components/client/utilities/sidebarMenu';
import { PageTitleProvider } from '~/src/lib/page-title-context';

interface LoggedinLayoutProps {
  children: React.ReactNode;
}

export default function LoggedinLayout({ children }: LoggedinLayoutProps) {
  return (
    <main>
      <AppToolbar title='Rationes Charitatis - Charity Accounting' />
      <PageTitleProvider>
        <SideBarMenuResponsive>
          <Suspense fallback={<div className='p-4'>Loading…</div>}>
            {children}
          </Suspense>
        </SideBarMenuResponsive>
      </PageTitleProvider>
    </main>
  );
}
