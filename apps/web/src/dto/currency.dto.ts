import { ISO4217Currency } from '@rationes/db/models';

type currencyDto = Pick<
  ISO4217Currency,
  | 'id'
  | 'entity'
  | 'alphabeticCode'
  | 'currency'
  | 'minorUnit'
  | 'numericCode'
  | 'withdrawalDate'
>;

export type currSelectDto = Pick<ISO4217Currency, 'id' | 'alphabeticCode'>;

export const toCurrencyDto = ({
  id,
  entity,
  alphabeticCode,
  currency,
  minorUnit,
  numericCode,
  withdrawalDate,
}: ISO4217Currency): currencyDto => ({
  id,
  entity,
  alphabeticCode,
  currency,
  minorUnit,
  numericCode,
  withdrawalDate,
});

export const toCurrCodeSelect = ({
  id,
  alphabeticCode,
}: ISO4217Currency): currSelectDto => ({
  id,
  alphabeticCode,
});
