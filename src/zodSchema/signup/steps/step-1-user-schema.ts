import { z } from 'zod';
import { Honorific } from '~/src/zenstack/models';
import { saluationEnum } from '~/src/app/constants/constants';
import { passwordSchema } from '~/src/zodSchema/password';
import { withPasswordMatch } from '../shared-refinements';

const passwordMismatchErrorMessage =
  'Password and confirmed passwords must be identical.';

// export const userStepSchema = z
//   .object({
//     honorific: z.enum(Honorific),
//     displayName: z.string().min(1, 'Display Name is required'),
//     firstName: z.string().min(1, 'First Name is required'),
//     familyName: z.string().min(1, 'familyName is required'),
//     password: passwordSchema,
//     confirmedPassword: z.string(),
//     email: z.email('A valid email is required'),
//   })
//   .refine((data) => data.password === data.confirmedPassword, {
//     message: passwordMismatchErrorMessage,
//     path: ['confirmedPassword'],
//   });

export type UserStepValues = z.infer<typeof userStepSchema>;

export const userStepDefaults: UserStepValues = {
  honorific: Honorific.Mr,
  displayName: '',
  firstName: '',
  familyName: '',
  password: '',
  confirmedPassword: '',
  email: '',
};

export const userBaseSchema = z.object({
  honorific: z.enum(Honorific),
  displayName: z.string().min(1, 'Display Name is required'),
  firstName: z.string().min(1, 'First Name is required'),
  familyName: z.string().min(1, 'familyName is required'),
  password: passwordSchema,
  confirmedPassword: z.string(),
  email: z.email('A valid email is required'),
});

// const withPasswordMatch = <
//   T extends { password: string; confirmedPassword: string },
// >(
//   schema: z.ZodType<T, T>,
// ) =>
//   schema.refine((data) => data.password === data.confirmedPassword, {
//     message: 'Password and confirmed passwords must be identical.',
//     path: ['confirmedPassword'],
//   });
export const userStepSchema = withPasswordMatch(userBaseSchema);
