import { Metadata } from 'next/dist/lib/metadata/types/metadata-interface';
import { headers } from 'next/headers';
import { redirect, RedirectType } from 'next/navigation';
import LoadCurrenciesUI from '~/src/components/client/siteAdmin/setup/config/loadCurrencies';
import { auth } from '~/src/lib/auth';
import { requireSiteAdmin } from '~/src/lib/helper/guards';

export const metadata: Metadata = {
  title: 'Upload Currencies',
};

export default async function CurrencyUpload() {
  requireSiteAdmin();
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    redirect('/secure/unauthorised', RedirectType.replace);
  }

  // if (session.user.role !== 'admin') {
  //   redirect('/secure/unauthorised', RedirectType.replace);
  // }
  const userId = session.user.id;

  // return <div>Load countries page</div>;
  return <LoadCurrenciesUI userId={userId} />;
}
