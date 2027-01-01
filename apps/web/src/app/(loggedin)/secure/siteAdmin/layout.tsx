import { Suspense } from 'react';

import { requireSiteAdmin } from '~/src/lib/helper/requireSiteAdminPermission';

interface SiteAdminLayoutProps {
  children: React.ReactNode;
}

export default async function SiteAdminLayout({
  children,
}: SiteAdminLayoutProps) {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <SiteAdminGate>{children}</SiteAdminGate>
    </Suspense>
  );
}

async function SiteAdminGate({ children }: { children: React.ReactNode }) {
  await requireSiteAdmin();
  return children;
}
