import get from 'lodash/get';
import { Metadata } from 'next';
import { headers } from 'next/headers';
import { redirect, RedirectType } from 'next/navigation';
import DisplayFundUI from '~/src/components/client/funds/displayFunds';
import { auth } from '~/src/lib/auth';
import { getUserDb } from '@rationes/db';
import { getFunds } from '~/src/lib/helper/funds';
import { requirePermission } from '~/src/lib/helper/requirePermission';
import { getServerSession } from '~/src/lib/session';
export const metadata: Metadata = {
  title: 'New Fund Master Data',
};

export default async function FundMasterDataDisplay() {
  await requirePermission({ fund: ['display'] });
  const session = await getServerSession();

  if (!session) {
    redirect('/secure/unauthorised', RedirectType.replace);
  }

  const userId = session.user.id;
  const orgId = session.session.activeOrganizationId
    ? session.session.activeOrganizationId
    : '';

  const funds = await getFunds(userId, orgId);

  console.log(`funds ${JSON.stringify(funds, null, 2)}`);
  return (
    <>
      <DisplayFundUI userId={userId} orgId={orgId} funds={funds} />
    </>
  );
}
