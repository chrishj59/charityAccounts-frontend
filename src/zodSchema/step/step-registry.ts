import { z } from 'zod';

export type StepDefinition<TSchema extends z.ZodType> = {
  key: string;
  title: string;
  schema: TSchema;
  defaultValues: z.infer<TSchema>;
};

export function defineStep<TSchema extends z.ZodType>(
  def: StepDefinition<TSchema>,
) {
  return def;
}
