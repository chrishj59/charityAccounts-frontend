'use server';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { auth } from '~/src/lib/auth';

// Type for ISO date strings like "2024-09-16"
type ISODateString = `${number}-${number}-${number}`;

export async function requireSiteAdmin() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect('/login');
  if (!session.user.role?.split(',').includes('admin'))
    redirect('/secure/unauthorised');
  return session;
}

export async function requireOrgAdminRole(allowed: string[]) {
  const member = await auth.api.getActiveMember({ headers: await headers() });
  const roles = member?.role?.split(',') ?? [];
  // if (!roles.some((r) => allowed.includes(r))) redirect('/secure/forbidden');
  if (!roles.some((r) => allowed.includes(r))) redirect('/secure/unauthorised');
  return member;
}

export async function isValidDate(date: unknown): Promise<boolean> {
  return date instanceof Date && !isNaN(date.getTime());
}

export async function isISODateString(value: string): Promise<boolean> {
  const isoPattern = /^\d{4}-\d{2}-\d{2}$/;
  if (!isoPattern.test(value)) return false;

  // Check if it's actually a valid date
  const date = new Date(value);
  return isValidDate(date);
}

export async function parseISODate(dateString: string): Promise<Date> {
  if (!isISODateString(dateString)) {
    throw new Error(`Invalid ISO date format: ${dateString}`);
  }

  return new Date(dateString);
}
