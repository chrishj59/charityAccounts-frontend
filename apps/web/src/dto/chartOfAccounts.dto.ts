import type { ChartOfAccounts } from '@rationes/db/models';

export type ChartOfAccountsDto = Pick<
  ChartOfAccounts,
  'id' | 'name' | 'fiscalPeriodRuleId' | 'GlAccountLength' | 'PartnerLength'
>;

export const toCoaDto = ({
  id,
  name,
  fiscalPeriodRuleId,
  GlAccountLength,
  PartnerLength,
}: ChartOfAccounts): ChartOfAccountsDto => ({
  id,
  name,
  fiscalPeriodRuleId,
  GlAccountLength,
  PartnerLength,
});

export interface coaListIF {
  id: string;
  name: string;
}
