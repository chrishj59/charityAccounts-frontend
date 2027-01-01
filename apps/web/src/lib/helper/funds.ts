import { cacheLife, cacheTag } from 'next/cache';
import { getUserDb } from '@rationes/db';

export async function getFunds(userId: string, orgId: string) {
  const db = await getUserDb(userId, orgId);
  return db.fund.findMany({
    select: { id: true, fundName: true, fundType: true },
    where: { organizationId: orgId },
    orderBy: { fundName: 'asc' },
  });
}

export type FundList = Awaited<ReturnType<typeof getFunds>>;
export type FundRow = FundList[number];
