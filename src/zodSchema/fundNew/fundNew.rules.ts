import { z } from 'zod';
import { addDays, startOfDay } from 'date-fns';
import { FundType } from '~/src/zenstack/models';
import { createWizardRules } from '~/src/components/client/utilities/createWizardRules';

export const tomorrow = () => startOfDay(addDays(new Date(), 1));

const futureDate = (label: string) =>
  z
    .date()
    .refine((d) => d >= tomorrow(), `${label} must be tomorrow or later`)
    .nullish();

// ---- plain step schemas (format rules only) ----
export const step1Schema = z.object({
  fundName: z.string().min(1, 'Fund name is required'),
  fundType: z.enum(FundType),
  donorName: z.string().optional(),
  managedById: z.string().optional(),
  objective: z.string().optional(),
  reviewDate: futureDate('Review date'),
});

export const step2Schema = z.object({
  projectEndDate: futureDate('Project end date'),
  donorReviewDate: futureDate('Donor review date'),
  returnSurplus: z.boolean(),
});

export const step3Schema = z.object({
  projectEndDate: futureDate('Project end date'),
  designatedDate: z.date().nullish(),
  designatedMeeting: z.string().min(1, 'Designation meeting is required'),
  designatedById: z.string().min(1, 'Designated by is required'),
});

export const step4Schema = z.object({
  confirmCorrect: z.literal(true, {
    message: 'You must confirm the details are correct',
  }),
});

const allFieldsSchema = z.object({
  ...step1Schema.shape,
  ...step2Schema.shape,
  ...step3Schema.shape,
  ...step4Schema.shape,
});

export type fundNewFullValues = z.infer<typeof allFieldsSchema>;

// type the field lists so trigger() accepts them
export const stepFundNewFields: Record<StepKey, (keyof fundNewFullValues)[]> = {
  '1': Object.keys(step1Schema.shape) as (keyof fundNewFullValues)[],
  '2': Object.keys(step2Schema.shape) as (keyof fundNewFullValues)[],
  '3': Object.keys(step3Schema.shape) as (keyof fundNewFullValues)[],
  '4': Object.keys(step4Schema.shape) as (keyof fundNewFullValues)[],
};

const plainSteps = {
  '1': step1Schema,
  '2': step2Schema,
  '3': step3Schema,
  '4': step4Schema,
};
export type StepKey = keyof typeof plainSteps;

// ---- which steps each type sees ----
export const stepsForFundType = (t?: FundType): StepKey[] => {
  switch (t) {
    case FundType.Designated:
      return ['1', '3', '4'];
    case FundType.Income:
    case FundType.Expendable:
    case FundType.Permanent:
      return ['1', '2', '4'];
    default:
      return ['1', '4']; // General
  }
};

// ---- required fields per type (the only place these rules live) ----
const common = ['fundName', 'managedById', 'objective', 'reviewDate'];
const restricted = [
  ...common,
  'donorName',
  'projectEndDate',
  'donorReviewDate',
];

export const requiredFields: Record<FundType, string[]> = {
  [FundType.General]: ['fundName'],
  [FundType.Designated]: [
    ...common,
    'projectEndDate',
    'designatedDate',
    'designatedMeeting',
    'designatedById',
  ],
  [FundType.Income]: restricted,
  [FundType.Expendable]: restricted,
  [FundType.Permanent]: restricted,
};

const labels: Record<string, string> = {
  fundName: 'Fund name',
  managedById: 'Managed by',
  objective: 'Objective',
  reviewDate: 'Review date',
  donorName: 'Donor name',
  projectEndDate: 'Project end date',
  donorReviewDate: 'Donor review date',
  designatedDate: 'Designation date',
  designatedMeeting: 'Designation meeting',
  designatedById: 'Designated by',
};

const rules = createWizardRules<StepKey>({
  steps: plainSteps,
  stepsFor: (t) => stepsForFundType(t as FundType),
  required: requiredFields,
  labels,
  discriminator: 'fundType',
});

const isBlank = (v: unknown) =>
  v == null || (typeof v === 'string' && v.trim() === '');

// stepFields = only check fields that belong to the step being validated
export const withRequired = <T extends z.ZodType>(
  schema: T,
  stepFields?: string[],
) =>
  schema.superRefine((d: any, ctx) => {
    for (const f of requiredFields[d.fundType as FundType] ?? []) {
      if (stepFields && !stepFields.includes(f)) continue;
      if (isBlank(d[f])) {
        ctx.addIssue({
          code: 'custom',
          path: [f],
          message: `${labels[f]} is required`,
        });
      }
    }
  });

export const stepValidators = rules.stepValidators;
export const buildFundSchema = (fundType?: FundType) =>
  rules.buildSchema(fundType);
// ---- what the form and resolver use ----
//   export const stepFundNewFields: Record<StepKey, string[]> = {
//   '1': Object.keys(step1Schema.shape),
//   '2': Object.keys(step2Schema.shape),
//   '3': Object.keys(step3Schema.shape),
//   '4': Object.keys(step4Schema.shape),
// };x§

// each step validator also carries fundType so the required-field rules can read it
// const stepValidator = (shape: z.core.$ZodShape) =>
//   withRequired(
//     z.object({ fundType: z.enum(FundType), ...shape }),
//     Object.keys(shape),
//   );

// export const stepValidators: Record<StepKey, z.ZodType> = {
//   '1': stepValidator(step1Schema.shape),
//   '2': stepValidator(step2Schema.shape),
//   '3': stepValidator(step3Schema.shape),
//   '4': stepValidator(step4Schema.shape),
// };

// export const buildFundSchema = (fundType?: FundType) => {
//   const shape = Object.assign(
//     {},
//     ...stepsForFundType(fundType).map((k) => plainSteps[k].shape),
//   );
//   return withRequired(z.object(shape));
// };

export const fundNewDefaults = () => ({
  fundName: '',
  fundType: FundType.General,
  donorName: '',
  managedById: '',
  objective: '',
  reviewDate: null,
  projectEndDate: null,
  donorReviewDate: null,
  returnSurplus: false,
  designatedDate: null,
  designatedMeeting: '',
  designatedById: '',
  confirmCorrect: false as true,
});
