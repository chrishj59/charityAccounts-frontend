import { z } from 'zod';

// Sign-in only checks that a password was entered. Complexity rules apply when
// a password is created or reset (sign-up, reset-password), not when logging in,
// so users whose passwords predate the rules are not locked out.
export const signinSchema = z.object({
  email: z.email({ pattern: z.regexes.rfc5322Email }),
  password: z.string().min(1, 'Password is required'),
});

export type signinInputValues = z.infer<typeof signinSchema>;
