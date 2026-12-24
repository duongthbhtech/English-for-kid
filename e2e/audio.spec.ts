import { expect, test, type Page } from '@playwright/test';
import { fileURLToPath } from 'node:url';

/** File wav 2 giây sinh sẵn — đứng thay cho bản thu mp3 của sách. */
const CLIP = fileURLToPath(new URL('./fixtures/g5-football-match.wav', import.meta.url));

async function loginAsAdmin(page: Page) {
  await page.goto('/');
  await page.getByRole('button', { name: /Bố mẹ \/ Giáo viên/ }).click();
  await page.getByLabel('Tên đăng nhập').fill('admin');
  await page.getByLabel('Mật khẩu').fill('admin123');
  await page.getByRole('button', { name: /Đăng nhập/ }).click();
  await expect(page.getByRole('heading', { name: 'Trang quản trị' })).toBeVisible();
}

test('nạp bản thu rồi bé nghe được mp3 thật thay vì giọng máy', async ({ page }) => {
  await loginAsAdmin(page);
  await page.getByRole('button', { name: /Âm thanh/ }).click();

  // Chưa nạp gì thì kho rỗng.
  await expect(page.getByText(/^0 file ·/)).toBeVisible();

  await page.locator('input[type="file"]').first().setInputFiles(CLIP);
  await expect(page.getByText(/^1 file ·/)).toBeVisible();
  await expect(page.getByText('g5-football-match', { exact: true })).toBeVisible();

  // Quay ra ngoài, vào vai bé.
  await page.getByRole('button', { name: /Thoát/ }).click();
  await page.getByRole('button', { name: /Thêm bé mới/ }).click();
  await page.getByPlaceholder(/Tên của bé/).fill('Bi');
  await page.getByRole('button', { name: /Bắt đầu chơi/ }).click();

  await page.getByRole('button', { name: /Nghe & Hiểu/ }).click();
  await page.getByRole('button', { name: /Mười phút cuối trận/ }).click();

  // Bài này có file trùng id nên hiện trình phát bản thu thật.
  await expect(page.getByText('🔊 Bản thu thật của sách')).toBeVisible();
  const player = page.getByTestId('audio-player');
  const play = player.getByRole('button', { name: 'Nghe bản thu' });
  await expect(play).toBeVisible();

  await play.click();
  await expect(player.getByRole('button', { name: 'Tạm dừng' })).toBeVisible();

  // Phát thật: thời gian phải chạy và thời lượng phải đọc được từ file.
  const audio = page.locator('audio').first();
  await expect
    .poll(async () => audio.evaluate((el: HTMLAudioElement) => el.currentTime), { timeout: 5000 })
    .toBeGreaterThan(0.3);
  expect(await audio.evaluate((el: HTMLAudioElement) => Math.round(el.duration))).toBe(2);

  // Tua lùi và đổi tốc độ phải tác động lên đúng thẻ audio.
  await player.getByRole('button', { name: 'Chậm', exact: true }).click();
  expect(await audio.evaluate((el: HTMLAudioElement) => el.playbackRate)).toBeCloseTo(0.75, 2);
  await player.getByRole('button', { name: /Lùi 5 giây/ }).click();
  // Đang phát nên đồng hồ nhích lại ngay, chỉ cần chắc là đã quay về đầu bài.
  expect(await audio.evaluate((el: HTMLAudioElement) => el.currentTime)).toBeLessThan(0.5);

  // Giọng máy vẫn còn đó để nghe tách từng câu.
  await expect(page.getByText(/Hoặc nghe bằng giọng máy/)).toBeVisible();
});

test('không nạp file thì màn nghe giữ nguyên như cũ', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Thêm bé mới/ }).click();
  await page.getByPlaceholder(/Tên của bé/).fill('Bi');
  await page.getByRole('button', { name: /Bắt đầu chơi/ }).click();
  await page.getByRole('button', { name: /Nghe & Hiểu/ }).click();
  await page.getByRole('button', { name: /Mười phút cuối trận/ }).click();

  await expect(page.getByText('🔊 Bản thu thật của sách')).toHaveCount(0);
  await expect(page.getByText(/Hoặc nghe bằng giọng máy/)).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Nghe cả bài/ })).toBeVisible();
});
