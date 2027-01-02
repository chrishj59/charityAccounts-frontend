export const ADMIN_ROLES = ['tenantAdmin', 'owner'] as const;

export const TEAM_ROLES: Record<string, string> = {
  'Fund Management': 'fundManager',
  'GL Posting': 'glPoster',
};

export type UpdateTeamResult = { ok: true } | { ok: false; error: string };
