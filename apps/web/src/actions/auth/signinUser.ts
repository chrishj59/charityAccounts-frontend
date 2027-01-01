'use server';

import { APIError } from 'better-auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { auth } from '~/src/lib/auth';
import { logError } from '~/src/lib/helper/logError';

type SignInEmailResponse = {
  success: boolean;
};
export async function signinUserAction(
  email: string,
  password: string,
): Promise<boolean> {
  await auth.api.signInEmail({
    body: { email, password },
  });

  let session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return false;
  }
  let organizationId: string | undefined = undefined;
  let organizationRole: string | undefined = undefined;

  const currentSession = session.session;

  const currentSessionUser = session.user;

  // const memberships = await db.member.findMany({
  //   where: { userId: session.user.id },
  // });
  const orgs = await auth.api.listOrganizations({
    headers: await headers(),
  });

  if (orgs.length > 0) {
    const userOrg = orgs[0];

    try {
      await auth.api.setActiveOrganization({
        body: {
          organizationId: userOrg.id,
          // organizationSlug: userOrg.slug,
        },
        headers: await headers(),
      });
    } catch (err: any) {
      if (err instanceof APIError) {
        console.log(err.status, err.message);
        logError('Sign in User', err);
        return false;
      } else {
        logError('set ActiveOrg error', err);
      }
    }

    session = await auth.api.getSession({
      headers: await headers(),
    });

    const fullOrg = await auth.api.getFullOrganization({
      headers: await headers(),
    });

    if (fullOrg?.members) {
      const myMember = fullOrg.members.find(
        (m) => m.userId === currentSessionUser.id,
      );
      organizationRole = myMember?.role;
    }

    //   const fund = await authDb.generalFund.create({
    //     data: {
    //       fundName: 'General Fund',
    //       managedById: userId,
    //       organizationId: userOrg.id,
    //     },
    //   });
    //   console.log(`Created default fund ${JSON.stringify(fund)}`);
    // }
  }
  redirect('/secure/home');
  return true;
}
