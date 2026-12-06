import { APIError } from 'better-auth';
import { ORMError } from '@zenstackhq/orm';

export function logError(context: string, error: unknown) {
  if (error instanceof APIError) {
    // Better Auth errors
    console.error(context, {
      status: error.status,
      code: error.body?.code,
      message: error.body?.message,
    });
  } else if (error instanceof ORMError) {
    // ZenStack errors
    console.error(context, {
      ...error,
      name: error.name,
      message: error.message,
      model: error.model,
      reason: error.reason,
      cause: error.cause,
      // ...error, // any extra enumerable fields
    });
  } else if (error instanceof Error) {
    console.error(context, error.message, error.stack);
  } else {
    console.error(context, error);
  }
}
