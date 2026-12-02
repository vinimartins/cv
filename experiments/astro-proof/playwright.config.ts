import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4321',
    browserName: 'chromium',
    headless: true,
  },
  webServer: {
    command: 'npx wrangler dev --config wrangler.jsonc --ip 127.0.0.1 --port 4321 --local',
    url: 'http://127.0.0.1:4321/en/',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
