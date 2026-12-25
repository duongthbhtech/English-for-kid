import { expect, test, type Page } from '@playwright/test';

/**
 * Trình duyệt chạy test không có giọng đọc nên không bắn onstart/onend như máy thật.
 * Giả lập cho đủ: chính lúc bắt đầu và kết thúc đọc là lúc app vẽ lại, và lỗi xáo bài
 * chỉ lộ ra khi app vẽ lại giữa ván.
 */
async function fakeSpeech(page: Page) {
  await page.addInitScript(() => {
    const synth = window.speechSynthesis;
    let stop = () => {};
    synth.speak = (u: SpeechSynthesisUtterance) => {
      const start = setTimeout(() => u.onstart?.(new Event('start') as SpeechSynthesisEvent), 10);
      // Từ đơn đọc nhanh, câu ví dụ đọc lâu: ván thắng lúc câu cuối còn đang đọc dở.
      const finish = () => {
        clearTimeout(start);
        clearTimeout(end);
        stop = () => {};
        u.onend?.(new Event('end') as SpeechSynthesisEvent);
      };
      const end = setTimeout(finish, u.text.length > 14 ? 1500 : 80);
      stop = finish;
    };
    synth.cancel = () => stop();
  });
}

const starsOf = (page: Page) =>
  page.evaluate(() => {
    const k = Object.keys(localStorage).find((x) => x.startsWith('kea.progress.v2.'))!;
    return JSON.parse(localStorage.getItem(k)!).stars as number;
  });

test('lật thẻ trong bài học: thẻ đứng yên một chỗ, chơi được tới hết, thưởng đúng một lần', async ({ page }) => {
  test.setTimeout(60_000);
  await fakeSpeech(page);
  await page.goto('/');
  await page.getByRole('button', { name: /Thêm bé mới/ }).click();
  await page.getByPlaceholder(/Tên của bé/).fill('Bi');
  await page.getByRole('button', { name: /Bắt đầu chơi/ }).click();
  await expect(page.getByText(/Chọn hòn đảo nào/)).toBeVisible();

  // Đánh dấu xong bước 1 của bài 1 để vào thẳng bước lật thẻ.
  await page.evaluate(() => {
    const k = Object.keys(localStorage).find((x) => x.startsWith('kea.progress.v2.'))!;
    const p = JSON.parse(localStorage.getItem(k)!);
    const lessonSteps = Object.fromEntries([['animals-l1', ['flashcard']]]);
    localStorage.setItem(k, JSON.stringify({ ...p, lessonSteps }));
  });
  await page.reload();
  await page.getByRole('button', { name: /Đảo Động Vật/ }).first().click();
  await page.getByRole('button', { name: /Bước 2.*Lật thẻ tìm cặp/s }).first().click();
  await expect(page.getByText('Lật thẻ tìm cặp 🃏')).toBeVisible();

  const cards = page.locator('main button.aspect-square');
  const count = await cards.count();
  expect(count).toBeGreaterThanOrEqual(4);
  const before = await starsOf(page);

  // Chơi như một bé nhớ siêu giỏi: ghi lại từng vị trí, lật lại thì phải ra đúng từ cũ.
  const seen = new Map<number, string>();
  const done = new Set<number>();
  const flip = async (i: number) => {
    await expect(cards.nth(i)).toHaveAttribute('aria-label', 'Thẻ úp');
    await expect(async () => {
      await cards.nth(i).click();
      await expect(cards.nth(i)).not.toHaveAttribute('aria-label', 'Thẻ úp', { timeout: 200 });
    }).toPass({ timeout: 8000 });
    await page.waitForTimeout(120); // đủ để onstart và onend bắn
    const word = (await cards.nth(i).getAttribute('aria-label'))!;
    if (seen.has(i)) expect(word, `thẻ số ${i} đổi thành từ khác`).toBe(seen.get(i));
    seen.set(i, word);
    return word;
  };
  const mateOf = (i: number, w: string) => [...seen].find(([j, x]) => j !== i && x === w && !done.has(j))?.[0];

  while (done.size < count) {
    const known = [...seen].find(([i, w]) => !done.has(i) && mateOf(i, w) !== undefined)?.[0];
    const first = known ?? [...Array(count).keys()].find((i) => !seen.has(i))!;
    const word = await flip(first);
    const second = mateOf(first, word) ?? [...Array(count).keys()].find((i) => i !== first && !seen.has(i))!;
    if ((await flip(second)) === word) {
      done.add(first).add(second);
    } else {
      await expect(cards.nth(second)).toHaveAttribute('aria-label', 'Thẻ úp');
    }
    for (const i of done) await expect(cards.nth(i)).toHaveAttribute('aria-label', seen.get(i)!);
  }

  // Thắng rồi để yên: sao chỉ được cộng một lần.
  await expect.poll(() => starsOf(page)).toBe(before + 3);
  await page.waitForTimeout(2500);
  expect(await starsOf(page)).toBe(before + 3);
});
