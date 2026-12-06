import { requireOrgAdminRole, requireSiteAdmin } from '~/src/lib/helper/guards';

interface OrgAdminLayoutProps {
  children: React.ReactNode;
}

export default async function OrgAdminLayout({
  children,
}: OrgAdminLayoutProps) {
  requireOrgAdminRole(['tenantAdmin', 'owner']);

  return <> {children}</>;
}
