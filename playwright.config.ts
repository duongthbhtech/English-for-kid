import { defineConfig, devices } from '@playwright/test';

/**
 * Chạy trên trình duyệt thật ở khổ điện thoại nhỏ — đây là tầng duy nhất bắt được
 * lỗi layout (nút tràn khỏi màn hình, chữ chồng nhau) mà tsc/lint/jsdom không thấy.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  // Một tiến trình `vite preview` phục vụ cả suite. Chạy song song nhiều worker
  // thì nó nghẽn và `page.goto` timeout ở 30s — test đỏ vì server, không phải vì
  // app. Chậm hơn ~1 phút nhưng kết quả đáng tin; đỏ là đỏ thật.
  workers: 1,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'phone-360', use: { ...devices['Pixel 5'], viewport: { width: 360, height: 740 } } },
    { name: 'tablet', use: { ...devices['Desktop Chrome'], viewport: { width: 820, height: 1180 }, isMobile: false } },
  ],
  // BUILD trước rồi mới preview. Hai lý do:
  //  1. `preview` một mình sẽ phục vụ dist/ cũ -> test báo xanh trên code cũ.
  //  2. `dev` sẽ xung đột với dev server đang chạy ở cổng 5173 (Vite không cho
  //     hai dev process cùng một project).
  webServer: {
    command: 'npm run build && npx vite preview --port 4173 --strictPort --host 127.0.0.1',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
