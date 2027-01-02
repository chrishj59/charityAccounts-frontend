import { Organization, Team, UserWithRole } from 'better-auth/plugins';

export interface NEW_USER {
  user: UserWithRole;
  org: Organization;
  company: Team;
}
