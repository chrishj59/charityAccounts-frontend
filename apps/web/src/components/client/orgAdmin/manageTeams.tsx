'use client';
import { usePageTitle } from '~/src/lib/page-title-context';
import { useEffect, useState, useTransition } from 'react';
import { updateTeam } from '~/src/actions/team/updateTeam';
import { useSetPageTitle } from '~/src/lib/helper/useSetPageTitle';

interface manageTeamsprops {
  userId: string;
  orgId: string;
  teamId: string;
  memberId: string;
}

export default function ManageTeamsUI({
  userId,
  orgId,
  teamId,
  memberId,
}: manageTeamsprops) {
  // const { setTitle } = usePageTitle();

  // useEffect(() => {
  //   setTitle('Manage teams');
  // }, [setTitle]);
  useSetPageTitle('Manage teams');

  const [pending, startTransition] = useTransition();

  const [error, setError] = useState<string | null>(null);

  const onClick = () =>
    startTransition(async () => {
      const res = await updateTeam(teamId, memberId);
      setError(res.ok ? null : res.error);
    });
  return (
    <>
      Manage Team UI
      <button onClick={onClick} disabled={pending}>
        {pending ? 'Saving...' : 'Assign to team'}
      </button>
      {error && <p role='alert'>{error}</p>}
    </>
  );
}
