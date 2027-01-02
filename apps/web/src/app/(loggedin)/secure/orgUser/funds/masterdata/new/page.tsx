import { add } from 'date-fns';
import { Metadata } from 'next';
import { headers } from 'next/headers';
import { redirect, RedirectType } from 'next/navigation';
import { NextRequest } from 'next/server';
import CreateFundUI from '~/src/components/client/funds/createFund';
import { toCurrCodeSelect } from '~/src/dto/currency.dto';
import { auth } from '~/src/lib/auth';
import { getUserDb } from '@rationes/db';
import { getCurrencies } from '~/src/lib/helper/currency';
import { requirePermission } from '~/src/lib/helper/requirePermission';
import { usePageTitle } from '~/src/lib/page-title-context';
import { UserNameUI } from '~/src/types/ui-types/user';
import { ISO4217Currency } from '@rationes/db/models';
import { getServerSession } from '~/src/lib/session';

export const metadata: Metadata = {
  title: 'New Fund Master Data',
};
export default async function FundMasterDataNew() {
  await requirePermission({ fund: ['create'] });
  const session = await getServerSession();

  if (!session) {
    redirect('/secure/unauthorised', RedirectType.replace);
  }

  const userId = session.user.id;
  const orgId = session.session.activeOrganizationId
    ? session.session.activeOrganizationId
    : '';
  const userDb = await getUserDb(userId, orgId);
  const orgUsers = await auth.api.listMembers({
    query: {
      organizationId: orgId, // An optional organization ID to list members for. If not provided, will default to the user's active organization.
      limit: 100, // The limit of members to return.
      offset: 0, // The offset to start from.
      sortBy: 'createdAt', // The field to sort by.
      sortDirection: 'asc', // The direction to sort by.
      // filterField: 'createdAt', // The field to filter by.
      // filterOperator: 'eq', // The operator to filter by.
      // filterValue: 'value', // The value to filter by.
    },
    // This endpoint requires session cookies.
    headers: await headers(),
  });

  const userNames: UserNameUI[] = orgUsers.members.map((m) => ({
    id: m.userId,
    name: m.user.name,
  }));
  console.log(`orgUsers ${JSON.stringify(userNames, null, 2)}`);

  const tomorrow = add(new Date(), { days: 1 });
  const currencies = await getCurrencies();
  // console.log(`currencies ${JSON.stringify(currencies, null, 2)}`);
  const currSelectList = currencies
    .filter(
      (curr: ISO4217Currency) =>
        curr.alphabeticCode === 'GBP' &&
        curr.entity ===
          'UNITED KINGDOM OF GREAT BRITAIN AND NORTHERN IRELAND (THE)',
    )
    .map((curr: ISO4217Currency) => toCurrCodeSelect(curr));

  return (
    <CreateFundUI
      userId={userId}
      orgId={orgId}
      tomorrow={tomorrow}
      userNames={userNames}
      currencies={currSelectList}
    />
  );
}
