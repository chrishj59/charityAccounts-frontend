import type { TeamRole } from '~/src/zenstack/models'; // path depends on your generated output

export type TeamRoleDto = Pick<TeamRole, 'id' | 'description' | 'roleName'>;

export const toTeamRoleDto = ({
  id,
  description,
  roleName,
}: TeamRole): TeamRoleDto => ({
  id,
  description,
  roleName,
});

export type teamRoleNewType = {
  description: string;
  roleName: string;
};
