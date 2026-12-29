import { expect, test } from '@playwright/test';

test('thẻ từ vựng phát bản thu sẵn, không dùng giọng máy', async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { deviceSpoke: string[]; clipsEnded: number };
    w.deviceSpoke = [];
    w.clipsEnded = 0;
    window.speechSynthesis.speak = (u) => {
      if (u.volume > 0) w.deviceSpoke.push(u.text);
    };
    const RealAudio = window.Audio;
    window.Audio = function () {
      const a = new RealAudio();
      a.addEventListener('ended', () => {
        if (a.src.endsWith('.mp3')) w.clipsEnded++;
      });
      return a;
    } as unknown as typeof Audio;
  });
  await page.goto('/');
  await page.getByRole('button', { name: /Thêm bé mới/ }).click();
  await page.getByPlaceholder(/Tên của bé/).fill('Bi');
  await page.getByRole('button', { name: /Bắt đầu chơi/ }).click();
  await page.getByRole('button', { name: /Đảo Động Vật/ }).first().click();
  await page.getByRole('button', { name: /Bước 1/ }).first().click();

  const clip = page.waitForResponse((r) => /\/voice\/\w+\.mp3$/.test(r.url()));
  await page.getByRole('button', { name: 'Nghe từ' }).click();
  expect((await clip).ok()).toBe(true);
  // Chờ phát hết thật, chứ không chỉ tải được file.
  await expect
    .poll(() => page.evaluate(() => (window as unknown as { clipsEnded: number }).clipsEnded), { timeout: 10_000 })
    .toBeGreaterThan(0);
  expect(await page.evaluate(() => (window as unknown as { deviceSpoke: string[] }).deviceSpoke)).toEqual([]);
});
