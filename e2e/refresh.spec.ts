import { expect, test, type Page } from '@playwright/test';

/** Giả cảnh vừa đẩy bản mới: file của bản cũ không còn, tới khi trang được tải lại (?r=). */
async function dropOldFiles(page: Page, file: RegExp, always = false) {
  await page.route(file, (r) => (always || !page.url().includes('?r=') ? r.fulfill({ status: 404, body: '' }) : r.continue()));
}
async function enter(page: Page) {
  await page.getByRole('button', { name: /Thêm bé mới/ }).click();
  await page.getByPlaceholder(/Tên của bé/).fill('Bi');
  await page.getByRole('button', { name: /Bắt đầu chơi/ }).click();
}

test('máy còn giữ trang cũ: mở lên tự tải bản mới, không trắng màn hình', async ({ page }) => {
  await dropOldFiles(page, /assets\/index-.*\.js/);
  await page.goto('/');
  await expect(page.getByRole('button', { name: /Thêm bé mới/ })).toBeVisible();
  expect(page.url()).toContain('?r=');
});

test('đang mở sẵn thì có bản mới: vào một mục là tự tải lại rồi vào được', async ({ page }) => {
  await dropOldFiles(page, /assets\/FootballScreen-/);
  await page.goto('/');
  await enter(page);
  await page.getByRole('button', { name: /Câu lạc bộ bóng đá/ }).click();
  await page.waitForURL(/\?r=/);
  await page.getByRole('button', { name: /Câu lạc bộ bóng đá/ }).click();
  await expect(page.getByRole('button', { name: 'Chọn G-Arsenal' })).toBeVisible();
});

test('tải lại vẫn hỏng: hiện lời nhắn chứ không trắng, không lặp mãi', async ({ page }) => {
  await dropOldFiles(page, /assets\/FootballScreen-/, true);
  await page.goto('/');
  await enter(page);
  await page.getByRole('button', { name: /Câu lạc bộ bóng đá/ }).click();
  await page.waitForURL(/\?r=/);
  await page.getByRole('button', { name: /Câu lạc bộ bóng đá/ }).click();
  await expect(page.getByRole('button', { name: /Mở lại/ })).toBeVisible();
});
