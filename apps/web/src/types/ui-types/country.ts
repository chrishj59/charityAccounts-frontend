export type ISO3166CountryUI = {
  id?: number;
  name: string;
  alpha2: string;
  alpha3: string;
  countryCode: string;
  iso3166: string;
  region: string;
  subRegion: string;
  intermediateRegion: string;
  intermediateRegionCode: string;

  createdById: string;
  updatedById?: string | undefined;
};

export type ISO3166CountrySelectOption = {
  id: number;
  value: string;
  name: string;
};
