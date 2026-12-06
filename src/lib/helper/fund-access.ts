import { notFound, redirect } from "next/navigation";
import { getSession } from "../auth-client";
import { getUserDb } from "../db";
import { auth } from "../auth";
import { headers } from "next/headers";

export async function getFundAccess(orgId: string) {
 
  const { data: session, error } = await getSession()
  if (!session) redirect('/login')
 
  const userDb = await getUserDb(session.user.id, orgId)
  const member = await userDb.member.findFirst({
    where: {
      organizationId: orgId,
      userId: session.user.id,
    },
  });

  if (!member ) notFound()

  return {
    canSeeRestricted: ['ADMIN', 'FUND_MANAGER'].includes(member.role),
    canEdit: member.role === 'ADMIN',
  }
}



  

