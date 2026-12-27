import { Metadata } from 'next';
import { ChartOfAccounts } from '~/src/zenstack/models';
import { NextRequest } from 'next/server';
import { auth } from '~/src/lib/auth';
import { headers } from 'next/headers';
import { requireOrgAdminRole } from '~/src/lib/helper/guards';
import { getUserDb } from '~/src/lib/db';
import { redirect, RedirectType } from 'next/navigation';
import { ChartOfAccountsDto, toCoaDto } from '~/src/dto/chartOfAccounts.dto';

import ManageCoaUI from '~/src/components/client/siteAdmin/setup/config/mangeCoa';

export const metadata: Metadata = {
  title: 'Manage Chart of Accounts',
};

export default async function NewCoaPage(req: NextRequest) {
  requireOrgAdminRole(['tenantAdmin', 'owner']);
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    redirect('/secure/unauthorised', RedirectType.replace);
  }

  const userId = session.user.id;
  const orgId = session.session.activeOrganizationId;

  if (!orgId) {
    redirect('/secure/unauthorised', RedirectType.replace);
  }

  const userDb = await getUserDb(userId, orgId);

  const coa: ChartOfAccountsDto[] = await userDb.chartOfAccounts.findMany({
    select: {
      id: true,
      name: true,
      organizationId: true,
      fiscalPeriodRuleId: true,
      GlAccountLength: true,
      PartnerLength: true,
    },
  });

  return <ManageCoaUI userId={userId} orgId={orgId} coaList={coa} />;
}
