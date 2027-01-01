import { z } from 'zod';

export const confirmStepSchema = z.object({
  confirmCorrect: z.literal(true, {
    message: 'You must confirm the details are correct',
  }),
});

export type ConfirmStepValues = z.infer<typeof confirmStepSchema>;

export const confirmStepDefaults: ConfirmStepValues = {
  confirmCorrect: false as true, // see note below
};
