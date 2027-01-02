import { DesignatedFund, Fund, RestrictedFund } from '@rationes/db/models';

export type FundDto = Pick<
  Fund,
  'fundName' | 'donorName' | 'objective' | 'id' | 'organizationId'
>;

export const toFundDto = ({
  id,
  organizationId,
  fundName,
  donorName,
  objective,
}: Fund): FundDto => ({
  id,
  organizationId,
  fundName,
  donorName,
  objective,
});

export interface fundNewIF {
  id?: string;
  fundName: string;
  donorName?: string;
  objective?: string;
  reviewDate?: Date;
  organizationId: string;
  currencyCode: string;
  currencyId: number;
  createdById: string;
  managedById: string;
}

export interface fundRestrictedNewIF extends fundNewIF {
  projectEndDate: Date;
  donorReviewDate: Date;
  returnSurplus: boolean;
  reviewdate: Date;
  restrictedType: string;
}

export interface fundDesignatedNewIF extends fundRestrictedNewIF {
  designatedById: string;
  designatedMeeting: string;
  designatedDate: Date;
}

export interface fundPermanentNewIF extends fundRestrictedNewIF {}

export interface fundExpendableNewIF extends fundRestrictedNewIF {}

export interface fundIncomeNewIF extends fundRestrictedNewIF {}

export interface generalFundNewIF extends fundNewIF {
  managedById: string;
}
export type RestrictedFundDto = Pick<
  RestrictedFund,
  'projectEndDate' | 'restrictedType' | 'donorReviewDate' | 'returnSurplus'
>;

export const toRestrictedFundDto = ({
  projectEndDate,
  donorReviewDate,
  restrictedType,
  returnSurplus,
}: RestrictedFund): RestrictedFundDto => ({
  projectEndDate,
  donorReviewDate,
  restrictedType,
  returnSurplus,
});

export type restrictedFundNewType = {
  projectEndDate: Date;
  donorReviewDate: Date;
  restrictedType: string;
  returnSurplus: boolean;
};

export type DesignatedFundDto = Pick<
  DesignatedFund,
  'designatedDate' | 'designatedMeeting' | 'designatedById'
>;
export const toDesignatedFundDto = ({
  designatedById,
  designatedDate,
  designatedMeeting,
}: DesignatedFund): DesignatedFundDto => ({
  designatedById,
  designatedDate,
  designatedMeeting,
});

export type designatedFundNewType = {
  designatedById: string;
  designatedDate: Date;
  designatedMeeting: string;
};
