import { Metadata } from 'next';
import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import ManageTeamsUI from '~/src/components/client/orgAdmin/manageTeams';
import { auth } from '~/src/lib/auth';
import { requireOrgAdminRole } from '~/src/lib/helper/guards';
import { allDb } from '~/src/lib/db';
import { NextRequest } from 'next/server';

export const metadata: Metadata = {
  title: 'Manage Teams',
};

// team name -> org role granted by joining it (decided on the server)
const TEAM_ROLES: Record<string, string> = {
  'Fund Management': 'fundManager',
  'GL Posting': 'glPoster',
};

export default async function ManageTeams(req: NextRequest) {
  requireOrgAdminRole(['tenantAdmin', 'owner']);

  const userId = 'some id';
  const orgId = 'org id';
  const memberId = 'member-id';
  const teamId = 'team-id';

  // const updateTeam = async (teamId: string, memberId: string) => {
  //     // team membership
  //     const data = await auth.api.addTeamMember({
  //       body: {
  //         teamId: 'team-id', // required, The team the user should be a member of.
  //         userId: 'user-id', // required, The user ID which represents the user to be added as a member.
  //       },
  //       // This endpoint requires session cookies.
  //       headers: await headers(),
  //     });

  //     //org role (on the member row); can be a string or an array
  //     // await auth.api.updateMemberRole({
  //     //   body: { memberId, role: ['cashPoster'],  },
  //     //   headers: await headers,
  //     // });
  //     await auth.api.updateMemberRole({
  //       body: {
  //         role: [ 'fundManager', 'glPoster'], // required, The new role to be applied. This can be a string or array of strings representing the roles.
  //         memberId: memberId, // required, The member id to apply the role update to.
  //         organizationId: orgId, // An optional organization ID which the member is a part of to apply the role update. If not provided, you must provide session headers to get the active organization.
  //       },
  //       // This endpoint requires session cookies.
  //       headers: await headers(),
  //     });
  // };
  return (
    <ManageTeamsUI
      userId={userId}
      orgId={orgId}
      memberId={memberId}
      teamId={teamId}
    />
  );
}
