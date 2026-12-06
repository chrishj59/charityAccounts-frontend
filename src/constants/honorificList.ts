// import { Honorific } from '~/src/zenstack/models';

import { saluationEnum } from '../app/constants/constants';

type HonorificType = {
  label: string;
  value: string;
};

export const honorificList: HonorificType[] = Object.keys(saluationEnum).map(
  (key) => ({
    label: key,
    value: key,
  }),
);
