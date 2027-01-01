import { z } from 'zod';

export const withPasswordMatch = <
  T extends { password: string; confirmedPassword: string },
>(
  schema: z.ZodType<T, T>,
) =>
  schema.refine((data) => data.password === data.confirmedPassword, {
    message: 'Password and confirmed passwords must be identical.',
    path: ['confirmedPassword'],
  });

export const withUniqueEmail = <T extends { email: string }>(
  schema: z.ZodType<T, T>,
  uniqueEmailCheck: (email: string) => Promise<boolean>,
) =>
  schema.superRefine(async ({ email }, ctx) => {
    const emailUnique = await uniqueEmailCheck(email);
    if (!emailUnique) {
      ctx.addIssue({
        code: 'custom',
        message: 'The email already exists',
        path: ['email'],
      });
    }
  });
