import { ClientContract, ZenStackClient } from '@zenstackhq/orm';
import { schema, SchemaType } from './zenstack/schema.js';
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
('');
export const base = new ZenStackClient(schema, {
  dialect: new PostgresDialect({
    pool: new Pool({
      connectionString: process.env.DATABASE_URL,
    }),
  }),
  log: ['query', 'error'],
}).$use(new SoftDeletePlugin());

export const db = base.$use(
  defineCachePlugin({ provider: new MemoryCacheProvider() }),
);

export const allDb = db;
export const authDb = base.$use(new PolicyPlugin());

export const getUserDb = async (userId: string, orgId: string | null) => {
  // Site admin: global role on the user record

  const userRecord = await allDb.user.findUnique({
    where: { id: userId },
    select: { role: true },
  });

  const isSiteAdmin = userRecord?.role === 'admin';

  // Org roles: from the member table, only when an org is given
  // Trust the organisation only if the user is a member of it
  let activeOrgId: string | null = null;
  let orgRoles: string[] = [];
  if (orgId) {
    const member = await allDb.member.findFirst({
      where: { userId, organizationId: orgId },
      select: { role: true },
    });
    if (member) {
      activeOrgId = orgId;
      orgRoles = member.role.split(',').map((r: any) => r.trim());
    }
  }
  return authDb.$setAuth({
    id: userId,
    orgId: activeOrgId,
    roles: orgRoles,
    isSiteAdmin,
  });
};

export function asPlainClient<T>(client: T): ClientContract<SchemaType> {
  return client as unknown as ClientContract<SchemaType>;
}
