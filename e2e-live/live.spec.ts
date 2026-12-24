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
  // Giờ có ba đề thi thử (NTT, Cầu Giấy, Lương Thế Vinh) — chọn đúng một đề.
  await page.getByRole('button', { name: /Thi thử vào lớp 6 – Nguyễn Tất Thành/ }).click();
  await expect(page.locator('span.tabular-nums')).toBeVisible();

  // Cả ba đề phải có mặt trên bản deploy.
  await page.getByRole('button', { name: /Quay lại/ }).click();
  for (const name of [/Nguyễn Tất Thành/, /Cầu Giấy/, /Lương Thế Vinh/]) {
    await expect(page.getByRole('button', { name })).toBeVisible();
  }

  // tiến độ phải lưu được qua lần tải lại (localStorage hoạt động trên HTTPS)
  await page.reload();
  await expect(page.getByText(/Chọn hòn đảo nào/)).toBeVisible();

  expect(errors, `lỗi JS trên bản deploy:\n${errors.join('\n')}`).toEqual([]);
});
