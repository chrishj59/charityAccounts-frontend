import { Metadata } from 'next/dist/lib/metadata/types/metadata-interface';

import { redirect, RedirectType } from 'next/navigation';
import LoadCurrenciesUI from '~/src/components/client/siteAdmin/setup/config/loadCurrencies';

import { requireSiteAdmin } from '~/src/lib/helper/requireSiteAdminPermission';
import { getServerSession } from '~/src/lib/session';

export const metadata: Metadata = {
  title: 'Upload Currencies',
};

export default async function CurrencyUpload() {
  await requireSiteAdmin();
  const session = await getServerSession();

  if (!session) {
    redirect('/secure/unauthorised', RedirectType.replace);
  }

  const userId = session.user.id;

  return <LoadCurrenciesUI userId={userId} />;
}
