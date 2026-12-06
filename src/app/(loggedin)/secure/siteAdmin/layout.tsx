import { requireSiteAdmin } from '~/src/lib/helper/guards';

interface SiteAdminLayoutProps {
  children: React.ReactNode;
}

export default async function SiteAdminLayout({
  children,
}: SiteAdminLayoutProps) {
  await requireSiteAdmin();

  return <> {children}</>;
}
