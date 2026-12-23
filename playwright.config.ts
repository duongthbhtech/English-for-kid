import { defineConfig, devices } from '@playwright/test';

/**
 * Chạy trên trình duyệt thật ở khổ điện thoại nhỏ — đây là tầng duy nhất bắt được
 * lỗi layout (nút tràn khỏi màn hình, chữ chồng nhau) mà tsc/lint/jsdom không thấy.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'phone-360', use: { ...devices['Pixel 5'], viewport: { width: 360, height: 740 } } },
    { name: 'tablet', use: { ...devices['Desktop Chrome'], viewport: { width: 820, height: 1180 }, isMobile: false } },
  ],
  // Dùng dev server chứ KHÔNG dùng `preview`: preview phục vụ thư mục dist/ đã build
  // từ trước, nên test sẽ chạy trên bản cũ và báo xanh sai.
  webServer: {
    command: 'npm run dev -- --port 4173 --strictPort --host 127.0.0.1',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
