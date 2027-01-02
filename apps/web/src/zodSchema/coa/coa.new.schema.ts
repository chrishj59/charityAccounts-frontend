import z, { string } from 'zod';

export const coaNewSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  GlAccountLength: z.int().min(1, 'GL account length is required'),
  PartnerLength: z.int().min(1, 'Partner Account length is required'),
});

export type coaFormValues = z.infer<typeof coaNewSchema>;
