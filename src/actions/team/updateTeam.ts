'use server';

import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { auth } from '~/src/lib/auth';
import { allDb } from '~/src/lib/db';
import {
  ADMIN_ROLES,
  TEAM_ROLES,
  type UpdateTeamResult,
} from '~/src/lib/helper/teamRoles';
// team name -> org role granted by joining it (decided on the server)
// const TEAM_ROLES: Record<string, string> = {
//   'Fund Management': 'fundManager',
//   'GL Posting': 'glPoster',
// };

type Result = { ok: true } | { ok: false; error: string };

export async function updateTeam(
  teamId: string,
  memberId: string,
): Promise<Result> {
  const h = await headers();

  // 1. caller must be tenantAdmin/owner of the active org
  const caller = await auth.api.getActiveMember({ headers: h });
  const callerRoles = caller?.role?.split(',') ?? [];
  if (
    !caller ||
    !callerRoles.some((r) => ['tenantAdmin', 'owner'].includes(r))
  ) {
    return { ok: false, error: 'Forbidden' };
  }
  const orgId = caller.organizationId;

  // 2. target member and team must belong to the caller's org
  const member = await allDb.member.findFirst({
    where: { id: memberId, organizationId: orgId },
  });
  const team = await allDb.team.findFirst({
    where: { id: teamId, organizationId: orgId },
  });
  if (!member || !team) return { ok: false, error: 'Not found' };

  try {
    await auth.api.addTeamMember({
      body: { teamId, userId: member.userId },
      headers: h,
    });
    // 3. merge, don't replace
    const extra = TEAM_ROLES[team.name];
    if (extra) {
      const merged = Array.from(new Set([...member.role.split(','), extra]));
      await auth.api.updateMemberRole({
        body: { memberId, role: merged, organizationId: orgId },
        headers: h,
      });
    }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Failed' };
  }

  revalidatePath('/secure/orgAdmin/manageTeams');
  return { ok: true };
}
