import { Suspense } from 'react';
import { Metadata } from 'next';
import { headers } from 'next/headers';
import { redirect, RedirectType } from 'next/navigation';
import ManageTeamRolesUI from '~/src/components/client/siteAdmin/setup/config/manageTeamRoles';
import { toTeamRoleDto } from '~/src/dto/teamRole.dto';
import { auth } from '~/src/lib/auth';
import { getUserDb } from '@rationes/db';
import { requireSiteAdmin } from '~/src/lib/helper/requireSiteAdminPermission';
import { getServerSession } from '~/src/lib/session';

export const metadata: Metadata = {
  title: 'Manage Team roles',
};

export default async function ManageTeamRolesPage() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <ManageTeamRoles />
    </Suspense>
  );
}

async function ManageTeamRoles() {
  const session = await requireSiteAdmin();

  const userDb = await getUserDb(
    session.user.id,
    session.session.activeOrganizationId ?? null,
  );
  const data = await userDb.teamRole.findMany();

  const teamRoles = data.map((role) => toTeamRoleDto(role));

  return <ManageTeamRolesUI userId={session.user.id} teamRoles={teamRoles} />;
}
