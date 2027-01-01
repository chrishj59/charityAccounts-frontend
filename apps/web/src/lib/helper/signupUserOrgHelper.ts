'use server';
import { allDb } from '@rationes/db';
import { email } from 'zod';

export async function isEmailAvailable(email: string): Promise<boolean> {
  try {
    const existingUser = await allDb.user.findFirst({
      select: { id: true },
      where: { email },
    });

    return existingUser === null;
  } catch (error) {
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
