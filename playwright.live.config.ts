import { defineConfig, devices } from '@playwright/test';

/** Kiểm bản đã deploy thật. Không khởi động server cục bộ. */
export default defineConfig({
  testDir: './e2e-live',
  reporter: [['list']],
  use: { trace: 'retain-on-failure' },
  projects: [{ name: 'phone-360', use: { ...devices['Pixel 5'], viewport: { width: 360, height: 740 } } }],
});
