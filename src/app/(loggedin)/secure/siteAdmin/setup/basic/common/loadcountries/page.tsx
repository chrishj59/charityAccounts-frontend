import { Metadata } from 'next/dist/lib/metadata/types/metadata-interface';
import { headers } from 'next/headers';
import { redirect, RedirectType } from 'next/navigation';
import LoadCountriesUI from '~/src/components/client/siteAdmin/setup/config/loadCountries';

import { auth } from '~/src/lib/auth';
import { requireSiteAdmin } from '~/src/lib/helper/guards';

export const metadata: Metadata = {
  title: 'Upload Countries',
};
export default async function CountryUpload() {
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
  return <LoadCountriesUI userId={userId} />;
}
