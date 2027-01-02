import { defineConfig, devices } from '@playwright/test';

process.loadEnvFile('.env.test');

export default defineConfig({
  testDir: './e2e',
  workers: 1,
  use: { baseURL: 'http://localhost:3000', trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command: 'pnpm --filter api start:dev',
      url: 'http://localhost:3001/api/auth/ok',
      reuseExistingServer: false,
    },
    {
      command: 'pnpm dev',
      url: 'http://localhost:3000',
      reuseExistingServer: false,
    },
  ],
});
