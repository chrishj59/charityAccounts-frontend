import { FundTypeEnum } from '../app/constants/constants';

type FundType = {
  label: string;
  value: string;
};

export const fundTypeList: FundType[] = Object.keys(FundTypeEnum).map(
  (key) => ({
    label: key,
    value: key,
  }),
);
