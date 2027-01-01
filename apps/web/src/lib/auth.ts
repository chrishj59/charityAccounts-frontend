import { createAuth } from '@rationes/auth';
import { nextCookies } from 'better-auth/next-js';

export const auth = createAuth([nextCookies()]);
