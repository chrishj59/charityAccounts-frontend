import { auth } from '~/src/lib/auth';
import { asPlainClient, authDb, getUserDb } from '@rationes/db';
import { schema } from '@rationes/db/schema';
import { RPCApiHandler } from '@zenstackhq/server/api';
import { NextRequestHandler } from '@zenstackhq/server/next';
import type { ClientContract } from '@zenstackhq/orm';
import type { SchemaType } from '@rationes/db/schema';
import { headers } from 'next/headers';

async function getClient(): Promise<ClientContract<SchemaType>> {
  const sessionResult = await auth.api.getSession({
    headers: await headers(),
  });

  // anonymous user: policy client with no auth context
  if (!sessionResult) return asPlainClient(authDb);

  const { session } = sessionResult;
  return asPlainClient(
    await getUserDb(session.userId, session.activeOrganizationId ?? null),
  );
}

const handler = NextRequestHandler({
  getClient,
  useAppDir: true,
  apiHandler: new RPCApiHandler<SchemaType>({ schema }),
});

export {
  handler as DELETE,
  handler as GET,
  handler as PATCH,
  handler as POST,
  handler as PUT,
};
