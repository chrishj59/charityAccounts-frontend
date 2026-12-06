import { z } from 'zod';
import { passwordRequirements } from '../constants/passordtests';

export const signinSchema = z.object({
  email: z.email({ pattern: z.regexes.rfc5322Email }),
  password: z.string().superRefine((value, ctx) => {
    passwordRequirements.forEach((req) => {
      if (!req.test(value)) {
        ctx.addIssue({
          code: 'custom',
          message: req.label,
          path: ['password'], // keep on one field, or omit path entirely
        });
      }
    });
  }),
});

export type signinInputValues = z.infer<typeof signinSchema>;
