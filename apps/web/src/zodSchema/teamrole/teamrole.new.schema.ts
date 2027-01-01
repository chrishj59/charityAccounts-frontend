import z from 'zod';

export const teamRoleNewSchema = z.object({
  description: z
    .string()
    .min(1, 'Description is required')
    .max(50, 'Description must be shorter than 50'),
  roleName: z
    .string()
    .min(1, 'Role is required')
    .max(30, 'Max length for role is 30'),
});

export type TeamRoleNewFormValues = z.infer<typeof teamRoleNewSchema>;
