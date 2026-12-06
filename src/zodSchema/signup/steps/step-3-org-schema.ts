import { z } from 'zod';

import { OrgPlanType, OrgLegalFormEnum } from '~/src/app/constants/constants';

export const orgStepSchema = z.object({
  tradingName: z.string().min(1, 'Trading name is required'),
  legalForm: z.enum(OrgLegalFormEnum),
  legalName: z.string().min(1, 'Legal name is required'),
  idType: z.number(),
  identification: z.string().min(1, 'Identification must be provided').max(30),
  accountType: z.enum(OrgPlanType),
  taxRef: z.string().optional(),
  companyNumber: z.string().optional(),
  charityNumber: z.string().optional(),
  companyName: z.string().optional(),
});

export type OrgStepValues = z.infer<typeof orgStepSchema>;

export const orgStepDefaults: OrgStepValues = {
  tradingName: '',
  legalForm: OrgLegalFormEnum.Company, // or a real default enum value if one exists
  legalName: '',
  idType: 0,
  identification: '',
  accountType: OrgPlanType.Free,
  taxRef: '',
  companyNumber: '',
  charityNumber: '',
  companyName: '',
};
