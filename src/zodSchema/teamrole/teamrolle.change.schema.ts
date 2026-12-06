import z from 'zod';

export const teamRoleChangeSchema = z.object({
  id: z.string().min(1, 'Id is required'),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(50, 'Description must be shorter than 50'),
  roleName: z
    .string()
    .min(1, 'Role is required')
    .max(30, 'Max length for role is 30'),
});

export type TeamRoleChangeFormValues = z.infer<typeof teamRoleChangeSchema>;
