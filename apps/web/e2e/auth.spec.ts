import { test, expect } from '@playwright/test';

test('sign up, sign in and get a session', async ({ request, baseURL }) => {
  const headers = { origin: baseURL! };
  const email = `e2e-${Date.now()}@example.com`;
  const password = 'Test-password-123!';

  const signUp = await request.post('/api/auth/sign-up/email', {
    headers,
    data: { name: 'E2E User', email, password },
  });
  expect(signUp.ok(), await signUp.text()).toBeTruthy();

  const signIn = await request.post('/api/auth/sign-in/email', {
    headers,
    data: { email, password },
  });
  expect(signIn.ok(), await signIn.text()).toBeTruthy();

  const session = await request.get('/api/auth/get-session');
  expect((await session.json())?.user.email).toBe(email);
});
test('a user cannot make themselves admin', async ({ request, baseURL }) => {
  const headers = { origin: baseURL! };
  const signUp = await request.post('/api/auth/sign-up/email', {
    headers,
    data: {
      name: 'Mallory',
      email: `m-${Date.now()}@example.com`,
      password: 'Test-password-123!',
    },
  });
  const { user } = await signUp.json();

  const update = await request.patch('/api/model/user/update', {
    headers,
    data: { where: { id: user.id }, data: { role: 'admin' } },
  });
  expect(update.ok()).toBeFalsy();

  const session = await (await request.get('/api/auth/get-session')).json();
  expect(session.user.role).not.toBe('admin');
});

test('sign out ends the session', async ({ request, baseURL }) => {
  const headers = { origin: baseURL! };
  await request.post('/api/auth/sign-up/email', {
    headers,
    data: {
      name: 'Out',
      email: `out-${Date.now()}@example.com`,
      password: 'Test-password-123!',
    },
  });

  const signOut = await request.post('/api/auth/sign-out', {
    headers,
    data: {},
  });
  expect(signOut.ok(), await signOut.text()).toBeTruthy();

  const session = await request.get('/api/auth/get-session');
  expect(await session.json()).toBeNull();
});
