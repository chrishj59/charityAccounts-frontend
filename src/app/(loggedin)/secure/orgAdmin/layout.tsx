import { Suspense } from 'react';
import { requireOrgAdminRole, requireSiteAdmin } from '~/src/lib/helper/guards';
import Loading from '../LoadingPage';

interface OrgAdminLayoutProps {
  children: React.ReactNode;
}

export default async function OrgAdminLayout({
  children,
}: OrgAdminLayoutProps) {
  <Suspense fallback={<Loading />}>
    requireOrgAdminRole(['tenantAdmin', 'owner']); return <> {children}</>;
    //{' '}
  </Suspense>;
}
