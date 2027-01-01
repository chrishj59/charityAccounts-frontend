import { z } from 'zod';
import { addressSchema } from './address-schema';
import { passwordSchema } from './password';
import { isEmailAvailable } from '~/src/lib/helper/signupUserOrgHelper';
import { Honorific, OrgLegalForm } from '@rationes/db/models';

import { OrgPlanType } from '../app/constants/constants';

const passwordMismatchErrorMessage = 'Confirm and Password do not match';

const uniqueEmail = async (email: string): Promise<boolean> => {
  return await isEmailAvailable(email);
};

export const userBaseSchema = z.object({
  honorific: z.enum(Honorific).optional(),
  displayName: z.string().min(1, 'Display Name is required'),
  firstName: z.string().min(1, 'First Name is required'),
  familyName: z.string().min(1, 'familyName is required'),
  password: passwordSchema,
  confirmedPassword: z.string(),
  email: z.email('A valid email is required'),
});

export const orgAddressSchema = z.object({
  address: addressSchema,
});

export const orgAddressSchemaStrict = z.object({
  address: addressSchema,
});

export const orgSchema = z.object({
  tradingName: z.string().min(1, 'Trading name is required').optional(),

  legalForm: z.enum(OrgLegalForm).optional(),

  legalName: z.string().min(1, 'Legal name is required').optional(),

  idType: z.number().optional(),

  identification: z
    .string()
    .min(1, 'Indentification must be provided')
    .max(30, 'Maximum length is 30 characters'),

  accountType: z.enum(OrgPlanType).optional(),
  taxRef: z.string().optional().optional(),
  companyNumber: z.string().optional(),
  charityNumber: z.string().optional(),
  companyName: z.string().optional(),
});

export const orgSchemaStrict = z.object({
  tradingName: z.string().min(1, 'Trading name is required'),
  legalForm: z.enum(OrgLegalForm),
  legalName: z.string().min(1, 'Legal name is required'),
  idType: z.number(),
  identification: z
    .string()
    .min(1, 'Indentification must be provided')
    .max(30, 'Maximum length is 30 characters'),
  accountType: z.enum(OrgPlanType),
  taxRef: z.string().optional().optional(),
  companyNumber: z.string().optional(),
  charityNumber: z.string().optional(),
  companyName: z.string().optional(),
});

export const confirmSchema = z.object({
  confirmCorrect: z.boolean().optional(),
});

export const confirmSchemaStrict = z.object({
  confirmCorrect: z.boolean(),
});

const withPasswordMatch = <
  T extends { password: string; confirmedPassword: string },
>(
  schema: z.ZodType<T, T>, // ← was z.ZodType<T> — input now matches output
) =>
  schema.refine((data) => data.password === data.confirmedPassword, {
    message: passwordMismatchErrorMessage,
    path: ['confirmedPassword'],
  });

const withUniqueEmail = <T extends { email: string }>(
  schema: z.ZodType<T, T>, // ← same fix
) =>
  schema.superRefine(async ({ email }, ctx) => {
    const emailUnique = await uniqueEmail(email);
    if (!emailUnique) {
      ctx.addIssue({
        code: 'custom',
        message: 'The email already exists',
        path: ['email'],
      });
    }
  });

export const userSchema = withUniqueEmail(withPasswordMatch(userBaseSchema));

export const userOrgSignupSchema = withUniqueEmail(
  withPasswordMatch(
    userBaseSchema
      .extend(orgAddressSchema.shape)
      .extend(orgSchema.shape)
      .extend(confirmSchema.shape),
  ),
);

export const userOrgSignupSchemaStrict = withUniqueEmail(
  withPasswordMatch(
    userBaseSchema
      .extend(orgAddressSchemaStrict.shape)
      .extend(orgSchemaStrict.shape)
      .extend(confirmSchemaStrict.shape),
  ),
);

export const userOrgSignupStrictSchema = withUniqueEmail(
  withPasswordMatch(userOrgSignupSchemaStrict),
); // no optionals

export type userOrgSignupStrictValues = z.infer<
  typeof userOrgSignupStrictSchema
>;
export type UserOrgSignupFormValues = z.infer<typeof userOrgSignupSchema>;

export const stepFields: Record<string, (keyof UserOrgSignupFormValues)[]> = {
  '1': [
    'honorific',
    'displayName',
    'firstName',
    'familyName',
    'password',
    'confirmedPassword',

    'email',

    // 'address',
  ],
  '2': ['address'],
  '3': [
    'tradingName',
    'legalForm',
    'legalName',
    'idType',
    'identification',
    'accountType',
    'taxRef',
    'companyNumber',
    'companyName',
    'charityNumber',
  ],
  '4': ['confirmCorrect'],
};

// export type orgInputValues = z.infer<typeof orgInputSchema>;
