import { z } from 'zod';

const ukPostcodeRegex = /^[A-Z]{1,2}[0-9R][0-9A-Z]? [0-9][ABD-HJLNP-UW-Z]{2}$/;

export const addressStepSchema = z
  .object({
    buildingCode: z.string().optional(),
    room: z.string().optional(),
    floor: z.number().optional(),
    careOf: z.string().max(50, 'The maximum length is 50').optional(),
    street2: z.string().max(50, 'The maximum length is 50').optional(),
    street3: z.string().max(10, 'Street3 can be up 10 characters').optional(),
    houseNumber: z.number().nullable().optional(),
    houseName: z.string().max(50, 'Name can be up 50 characters').optional(),
    street: z.string().min(2, 'Street is required').max(50),
    town: z.string().max(50, 'Town can be up 50 characters'),
    county: z.string().max(50, 'Town can be up 50 characters').optional(),
    postCode: z
      .string()
      .min(2, 'Post Code is required')
      .max(10)
      .toUpperCase()
      .trim(),
    countryCode: z.string(),
  })
  .superRefine((data, ctx) => {
    if (!data.houseName && data.houseNumber == null) {
      ctx.addIssue({
        code: 'custom',
        message: 'Either House Name or Number is required',
        path: ['houseNumber'],
      });
      ctx.addIssue({
        code: 'custom',
        message: 'Either House Name or Number is required',
        path: ['houseName'],
      });
    }
    if (data.postCode && data.countryCode === '826') {
      const normalized = data.postCode.trim().toUpperCase();
      if (!ukPostcodeRegex.test(normalized)) {
        ctx.addIssue({
          code: 'custom',
          message: 'Enter a valid UK postcode',
          path: ['postCode'],
        });
      }
    }
  });
export type AddressStepValues = z.infer<typeof addressStepSchema>;
export const addressStepFormSchema = z.object({ address: addressStepSchema });
export const addressStepDefaults: AddressStepValues = {
  houseNumber: null,
  houseName: '',
  street: '',
  street2: '',
  street3: '',
  county: '',
  town: '',
  postCode: '',
  countryCode: '',
};

export const addressStepFormDefaults = { address: addressStepDefaults };
