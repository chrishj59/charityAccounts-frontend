import { Metadata } from 'next';
import { headers } from 'next/headers';
import { redirect, RedirectType } from 'next/navigation';
import ManageTeamRolesUI from '~/src/components/client/siteAdmin/setup/config/manageTeamRoles';
import { toTeamRoleDto } from '~/src/dto/teamRole.dto';
import { auth } from '~/src/lib/auth';
import { authDb } from '~/src/lib/db';
import { requireSiteAdmin } from '~/src/lib/helper/guards';

export const metadata: Metadata = {
  title: 'Manage Team roles',
};

export default async function ManageTeamRolesPage() {
  await requireSiteAdmin();

  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    redirect('/secure/unauthorised', RedirectType.replace);
  }
  console.log(
    `ManageTeamRolesPage session ${JSON.stringify(session, null, 2)}`,
  );

  const data = await authDb.teamRole.findMany();

  const teamRoles = data.map((role) => toTeamRoleDto(role));

  console.log(`teamRoles ${JSON.stringify(teamRoles, null, 2)}`);

  return <ManageTeamRolesUI userId={session.user.id} teamRoles={teamRoles} />;
}
