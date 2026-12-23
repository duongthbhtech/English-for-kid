import { expect, test } from '@playwright/test';

const LIVE = 'https://duongthbhtech.github.io/English-for-kid/';

test('bản deploy chạy thật: tạo hồ sơ, vào bản đồ, mở đề thi thử', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

  await page.goto(LIVE);
  await page.getByRole('button', { name: /Thêm bé mới/ }).click();
  await page.getByPlaceholder(/Tên của bé/).fill('Bi');
  await page.getByRole('button', { name: /Bắt đầu chơi/ }).click();
  await expect(page.getByText(/Chọn hòn đảo nào/)).toBeVisible();

  await page.getByRole('button', { name: /Làm đề/ }).click();
  await page.getByRole('button', { name: /Thi thử vào lớp 6/ }).click();
  await expect(page.locator('span.tabular-nums')).toBeVisible();

  // tiến độ phải lưu được qua lần tải lại (localStorage hoạt động trên HTTPS)
  await page.reload();
  await expect(page.getByText(/Chọn hòn đảo nào/)).toBeVisible();

  expect(errors, `lỗi JS trên bản deploy:\n${errors.join('\n')}`).toEqual([]);
});
