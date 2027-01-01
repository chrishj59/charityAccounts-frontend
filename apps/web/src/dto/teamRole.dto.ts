import type { TeamRole } from '@rationes/db/models';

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
