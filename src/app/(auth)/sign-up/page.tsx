import { cacheLife } from 'next/cache';
import SignUpCharitatas from '~/src/components/client/auth/signup';
import { allDb } from '~/src/lib/db';
import { ISO3166CountrySelectOption } from '~/src/types/ui-types/country';

async function getCountryOptions(): Promise<ISO3166CountrySelectOption[]> {
  'use cache';
  cacheLife('days');

  const countries = await allDb.iSO3166Country.findMany({
    select: { id: true, countryCode: true, name: true },
  });

  return countries.map((country) => ({
    id: country.id,
    value: country.countryCode,
    name: country.name,
  }));
}

export default async function SignUpPage() {
  const countries = await getCountryOptions();
  return <SignUpCharitatas countries={countries} />;
}
