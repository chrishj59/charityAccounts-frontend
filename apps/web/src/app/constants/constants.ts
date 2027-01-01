// import type { SelectItem } from 'primereact/selectitem';

export enum saluationEnum {
  Mr = 'Mr',
  Mrs = 'Mrs',
  Miss = 'Miss',
  Dr = 'Dr',
  Professor = 'Professor',
}

export enum organisationCategoryEnum {
  Company = 'Company',
  Partnership = 'Partnership',
}

export enum FundTypeEnum {
  General = 'Unrestricted Fund',
  Designated = 'Designated Fund',
  Income = 'Income Fund',
  Expendable = 'Expendable Fund',
  Permanent = 'Permanent Fund',
}
export enum organisationTypeEnum {
  Company,
  Charity,
  Tax,
  TradingName,
}

export enum organisationIdTypeEnum {
  CompanyNum = 'CompanyNum',
  CharityNum = 'CharityNum',
  TaxId = 'TaxId',
  TradingName = 'TradingName',
}

export enum OrgLegalFormEnum {
  SoleTrader = 'SoleTrader',
  Company = 'Company',
}
export enum OrgIdentificationType {
  UTR_tax_ref = 'UTR_tax_ref',
  Company_Number = 'Company_Number',
  Charity_number = 'Charity_number',
}
export enum OrgPlanType {
  Trial = 'Trial',
  Free = 'Free',
  Standard = 'Standard',
  Premium = 'Premium',
}
