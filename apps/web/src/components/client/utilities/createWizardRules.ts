import { z } from 'zod';

export function createWizardRules<K extends string>(cfg: {
  steps: Record<K, z.ZodObject<any>>;
  stepsFor: (type?: string) => K[];
  required: Record<string, string[]>;
  labels: Record<string, string>;
  discriminator: string;
}) {
  const isBlank = (v: unknown) =>
    v == null || (typeof v === 'string' && v.trim() === '');

  const withRequired = <T extends z.ZodType>(schema: T, only?: string[]) =>
    schema.superRefine((d: any, ctx) => {
      for (const f of cfg.required[d[cfg.discriminator]] ?? []) {
        if (only && !only.includes(f)) continue;
        if (isBlank(d[f]))
          ctx.addIssue({
            code: 'custom',
            path: [f],
            message: `${cfg.labels[f] ?? f} is required`,
          });
      }
    });

  const stepValidators = {} as Record<K, z.ZodType>;

  for (const k of Object.keys(cfg.steps) as K[]) {
    const shape = cfg.steps[k].shape;
    stepValidators[k] = withRequired(
      z.object({ [cfg.discriminator]: z.string(), ...shape }),
      Object.keys(shape),
    );
  }

  const buildSchema = (type?: string) =>
    withRequired(
      z.object(
        Object.assign({}, ...cfg.stepsFor(type).map((k) => cfg.steps[k].shape)),
      ),
    );

  return { stepValidators, buildSchema };
}
