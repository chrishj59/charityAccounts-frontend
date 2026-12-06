import { OrgLegalForm } from '~/src/zenstack/models';
import SignUpCharitatas from '~/src/components/client/auth/signup';
import { allDb, authDb } from '~/src/lib/db';
import { ISO3166CountrySelectOption } from '~/src/types/ui-types/country';

export default async function SignUpPage() {
  const countries = await allDb.iSO3166Country.findMany({
    select: {
      id: true,
      countryCode: true,
      name: true,
    },
  });
  const legalForm = OrgLegalForm;
  console.log(`Countries found ${countries.length}`);

  const countrySelectOpt: ISO3166CountrySelectOption[] = [];
  if (countries) {
    countries.map((country) => {
      const _country: ISO3166CountrySelectOption = {
        id: country.id,
        value: country.countryCode,
        name: country.name,
      };
      countrySelectOpt.push(_country);
    });
  }

  return <SignUpCharitatas countries={countrySelectOpt} />;
}
