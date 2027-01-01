import { Metadata } from 'next';
import { ChartOfAccounts } from '@rationes/db/models';
import { NextRequest } from 'next/server';
import { auth } from '~/src/lib/auth';
import { headers } from 'next/headers';
import { requireOrgAdminRole } from '~/src/lib/helper/guards';
import { getUserDb } from '@rationes/db';
import { redirect, RedirectType } from 'next/navigation';
import { ChartOfAccountsDto, toCoaDto } from '~/src/dto/chartOfAccounts.dto';
import { getServerSession } from '~/src/lib/session';
import ManageCoaUI from '~/src/components/client/siteAdmin/setup/config/mangeCoa';

export const metadata: Metadata = {
  title: 'Manage Chart of Accounts',
};

export default async function NewCoaPage(req: NextRequest) {
  requireOrgAdminRole(['tenantAdmin', 'owner']);
  const session = await getServerSession();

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
