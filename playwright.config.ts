import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  // Files share one Next server, venue catalogue, moderation queue and test DB.
  // fullyParallel alone still runs different files concurrently.
  workers: 1,
  retries: 0,
  // Spec P21. Failure recordings can retain sessions, message bodies and the
  // accessibility tree. Keep only the runner's ID/status manifest in CI.
  preserveOutput: 'never',
  use: { baseURL: 'http://localhost:3100', trace: 'off', screenshot: 'off', video: 'off' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'corepack pnpm exec tsx scripts/web.ts start --port 3100 --hostname 127.0.0.1',
    env: {
      // Local HTTP/Mailpit only; database isolation is explicit below.
      APP_MODE: 'local',
      APP_ORIGIN: 'http://localhost:3100',
      IDENTITY_DATABASE_URL: process.env.TEST_IDENTITY_DATABASE_URL ?? '',
      APP_DATABASE_URL: process.env.TEST_APP_DATABASE_URL ?? '',
      OPS_DATABASE_URL: process.env.TEST_OPS_DATABASE_URL ?? '',
      SAFETY_DATABASE_URL: process.env.TEST_SAFETY_DATABASE_URL ?? '',
      MEDIA_BUCKET: 'meetwell-private-test',
    },
    // Wait for a rendered page. The liveness route is tested separately.
    url: 'http://localhost:3100/',
    reuseExistingServer: false,
    timeout: 60000,
  },
});
