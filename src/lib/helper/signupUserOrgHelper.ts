'use server';
import { authDb } from '~/src/lib/db';
import { email } from 'zod';

export async function userEmailExist(email: string): Promise<boolean> {
  try {
    const existingUser = await authDb.user.findFirst({ where: { email } });
    console.log(`userExists: ${JSON.stringify(existingUser)}`);
    return existingUser === null;
  } catch (error) {
    console.log(`error: ${JSON.stringify(error)}`);
    return true;
  }
}

export async function userEmailIsSiteAdmin(email: string): Promise<boolean> {
  const adminEmail = process.env.SITE_ADMIN_EMAIL;
  if (email === adminEmail) {
    return true;
  } else {
    return false;
  }
}
