import { ClientContract, ZenStackClient } from '@zenstackhq/orm';
import { schema, SchemaType } from '~/src/zenstack/schema';
import { SoftDeletePlugin } from '@zenstackhq/plugin-soft-delete';
import { PostgresDialect } from 'kysely';
import { PolicyPlugin } from '@zenstackhq/plugin-policy';
import { Pool } from 'pg';
import { MemoryCacheProvider } from '@visualbravo/zenstack-cache/providers/memory';
import { defineCachePlugin } from '@visualbravo/zenstack-cache';
// import { userContextType } from '../types/helper';
// import { headers } from 'next/headers';
// import { auth } from './auth';
// import { redirect, RedirectType } from 'next/navigation';

export const db = new ZenStackClient(schema, {
  dialect: new PostgresDialect({
    pool: new Pool({
      connectionString: process.env.DATABASE_URL,
    }),
  }),
  log: ['query', 'error'],
})
  .$use(new SoftDeletePlugin())
  .$use(defineCachePlugin({ provider: new MemoryCacheProvider() }));

export const allDb = db;
export const authDb = db.$use(new PolicyPlugin());

export const getUserDb = async (userId: string, orgId: string | null) => {
  // Site admin: global role on the user record
  const userRecord = await allDb.user.findUnique({
    where: { id: userId },
    select: { role: true },
  });
  const isSiteAdmin = userRecord?.role === 'admin';

  // Org roles: from the member table, only when an org is given
  let orgRoles: string[] = [];
  if (orgId) {
    const member = await allDb.member.findFirst({
      where: { userId, organizationId: orgId },
      select: { role: true },
    });
    orgRoles = member?.role ? member.role.split(',').map((r) => r.trim()) : [];
  }
  return authDb.$setAuth({
    id: userId,
    orgId,
    roles: orgRoles,
    isSiteAdmin,
  });
};

export function asPlainClient<T>(client: T): ClientContract<SchemaType> {
  return client as unknown as ClientContract<SchemaType>;
}
