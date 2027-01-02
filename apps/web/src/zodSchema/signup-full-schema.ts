import { z } from 'zod';

import { userBaseSchema } from '~/src/zodSchema/signup/steps/step-1-user-schema';
import { orgStepSchema } from '~/src/zodSchema/signup/steps/step-3-org-schema';
import { confirmStepSchema } from '~/src/zodSchema/signup/steps/step-4-confirm-schema';
import { isEmailAvailable } from '~/src/lib/helper/signupUserOrgHelper';
import { addressStepSchema } from '~/src/zodSchema/signup/steps/step-2-address-schema';
import {
  withPasswordMatch,
  withUniqueEmail,
} from '~/src/zodSchema/signup/shared-refinements';

export const fullSignupSchema = withUniqueEmail(
  withPasswordMatch(
    userBaseSchema
      .extend({ address: addressStepSchema })
      .extend(orgStepSchema.shape)
      .extend(confirmStepSchema.shape),
  ),
  isEmailAvailable,
);

export type FullSignupValues = z.infer<typeof fullSignupSchema>;
