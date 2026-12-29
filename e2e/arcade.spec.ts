import { expect, test, type Locator, type Page } from '@playwright/test';
import { CAFE, SORT_GROUPS } from '../src/data/arcade';

type Level = 'level1' | 'level2' | 'level3';

/** Tắt tiếng thì câu nói xong ngay, nên chơi trọn ván không phải chờ giọng đọc. */
async function openGame(page: Page, title: string, level: Level) {
  await page.goto('/');
  await page.getByRole('button', { name: /Thêm bé mới/ }).click();
  await page.getByPlaceholder(/Tên của bé/).fill('Bi');
  await page.getByRole('button', { name: /Bắt đầu chơi/ }).click();
  await expect(page.getByText(/Chọn hòn đảo nào/)).toBeVisible();
  await page.evaluate((lv) => {
    const key = Object.keys(localStorage).find((k) => k.startsWith('kea.progress.v2.'))!;
    localStorage.setItem(key, JSON.stringify({ ...JSON.parse(localStorage.getItem(key)!), level: lv, highestUnlocked: lv }));
  }, level);
  await page.reload();
  await page.getByRole('button', { name: 'Tắt tiếng' }).click();
  await page.getByRole('button', { name: /Khu trò chơi/ }).click();
  await page.getByRole('button', { name: new RegExp(title) }).click();
}

async function expectFits(page: Page) {
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(over, 'tràn ngang').toBeLessThanOrEqual(1);
}

async function expectWon(page: Page, stars: number) {
  await expect(page.getByText(`Bé nhận được ${stars} ngôi sao`)).toBeVisible({ timeout: 10_000 });
  await page.getByRole('button', { name: /Chơi tiếp/ }).click();
  await expect(page.getByRole('img', { name: `${stars} trên 3 sao` })).toHaveCount(1);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith('kea.progress.v2.'))!)!));
  expect(saved.stars).toBe(stars);
  expect(Object.values(saved.arcade)).toEqual([stars]);
}

async function dragTo(page: Page, piece: Locator, target: Locator) {
  await piece.scrollIntoViewIfNeeded();
  const a = (await piece.boundingBox())!;
  const b = (await target.boundingBox())!;
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 });
  await page.mouse.up();
}

const shot = async (page: Page, name: string) => {
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/${name}-${page.viewportSize()!.width}.png`, fullPage: true });
};

for (const level of ['level1', 'level2', 'level3'] as const) {
  test(`hứng đồ ${level}`, async ({ page }) => {
    test.setTimeout(120_000);
    await openGame(page, 'Hứng đồ', level);
    await expect(page.locator('[data-falling]').nth(1)).toBeAttached();
    await expectFits(page);
    await shot(page, `catch-${level}`);
    // Người chơi giỏi: né món sai, chạy tới món đúng.
    await page.evaluate(() => {
      const w = window as unknown as { bot: number };
      w.bot = window.setInterval(() => {
        const field = document.querySelector('[role=application]')!;
        const want = document.querySelector<HTMLElement>('[data-testid=target]')!.dataset.word;
        const box = field.getBoundingClientRect();
        const all = [...document.querySelectorAll<HTMLElement>('[data-falling]')].map((el) => {
          const r = el.getBoundingClientRect();
          return { word: el.dataset.falling, x: r.left + r.width / 2, y: r.top - box.top };
        });
        const lowest = all.filter((f) => f.y < box.height - 65).sort((a, b) => b.y - a.y)[0];
        if (!lowest) return;
        const far = lowest.x < box.left + box.width / 2 ? box.right - 30 : box.left + 30;
        const x = lowest.word === want ? lowest.x : far;
        field.dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: box.bottom - 20, bubbles: true }));
      }, 30);
    });
    await expect(page.getByText(/Bé nhận được/)).toBeVisible({ timeout: 100_000 });
    await page.evaluate(() => clearInterval((window as unknown as { bot: number }).bot));
    await expectWon(page, 3);
  });

  test(`quán ăn ${level}`, async ({ page }) => {
    await openGame(page, 'Quán ăn', level);
    await expectFits(page);
    let shown = false;
    for (let turn = 0; turn < 4; turn++) {
      await expect(page.getByText(`${turn}/4`)).toBeVisible();
      const order = JSON.parse((await page.getByTestId('order').getAttribute('data-order'))!) as [string, number][];
      for (const [word, n] of order) for (let i = 0; i < n; i++) await page.getByRole('button', { name: word, exact: true }).click();
      if (!shown) await shot(page, `cafe-${level}`);
      if (turn === 0) {
        // Thừa một món khách không gọi thì chưa nhận; lấy ra rồi dọn lại.
        const extra = CAFE[level].menu.find((d) => !order.some(([w]) => w === d.word))!.word;
        await page.getByRole('button', { name: extra, exact: true }).click();
        await page.getByRole('button', { name: /Dọn cho khách/ }).click();
        await expect(page.getByText(`${turn}/4`)).toBeVisible();
        await page.getByRole('button', { name: `Bỏ ra ${extra}` }).click();
      }
      shown = true;
      await page.getByRole('button', { name: /Dọn cho khách/ }).click();
    }
    await expectWon(page, 3);
  });

  test(`trốn tìm ${level}`, async ({ page }) => {
    await openGame(page, 'Trốn tìm', level);
    await expectFits(page);
    const status = page.locator('[role=status][data-answer]');
    const total = { level1: 5, level2: 6, level3: 7 }[level];
    for (let i = 0; i < total; i++) {
      await expect(page.getByText(`${i}/${total}`)).toBeVisible();
      await expect(status).not.toContainText('It is');
      const word = (await status.getAttribute('data-answer'))!;
      const g = page.getByRole('button', { name: word, exact: true });
      // Chạm vào đúng tâm con vật: phải còn chỗ nhìn thấy, không bị đồ đạc che hết.
      await g.locator('circle').click();
      if (i === 1) await shot(page, `hide-${level}`);
      await expect(page.getByText(`${i + 1}/${total}`)).toBeVisible();
    }
    await expectWon(page, 3);
  });

  test(`dọn đồ ${level}`, async ({ page }) => {
    await openGame(page, 'Dọn đồ', level);
    await expectFits(page);
    await shot(page, `sort-${level}`);
    const pieces = page.locator('button[aria-pressed]');
    const total = { level1: 8, level2: 9, level3: 12 }[level];
    for (let i = 0; i < total; i++) {
      const word = (await pieces.first().getAttribute('aria-label'))!;
      const right = SORT_GROUPS.find((g) => g.words[level].includes(word))!;
      if (i === 0) {
        const wrong = page.locator(`[data-drop]:not([data-drop="${right.id}"])`).first();
        await dragTo(page, pieces.first(), wrong);
        await expect(page.getByText(`0/${total}`)).toBeVisible();
        await page.waitForTimeout(600);
      }
      const basket = page.locator(`[data-drop="${right.id}"]`);
      if (i % 2) {
        await pieces.first().click();
        await basket.click();
      } else await dragTo(page, pieces.first(), basket);
      await expect(page.getByText(`${i + 1}/${total}`)).toBeVisible();
    }
    await expectWon(page, 3);
  });

  test(`ghép bóng ${level}`, async ({ page }) => {
    await openGame(page, 'Ghép bóng', level);
    await expectFits(page);
    await shot(page, `shadow-${level}`);
    const pieces = page.locator('button[aria-pressed]');
    const size = { level1: 3, level2: 4, level3: 6 }[level];
    for (let round = 0; round < 3; round++) {
      await expect(page.getByText(`${round}/3`)).toBeVisible();
      await expect(pieces).toHaveCount(size);
      for (let left = size; left > 0; left--) {
        const word = (await pieces.first().getAttribute('aria-label'))!;
        await dragTo(page, pieces.first(), page.locator(`[data-drop="${word}"]`));
        if (left > 1) await expect(pieces).toHaveCount(left - 1);
      }
    }
    await expectWon(page, 3);
  });

  test(`tập viết ${level}`, async ({ page }) => {
    test.setTimeout(90_000);
    await openGame(page, 'Tập viết chữ', level);
    await expectFits(page);
    const pad = page.getByTestId('trace');
    await pad.scrollIntoViewIfNeeded();
    const rounds = level === 'level3' ? 3 : 4;
    for (let r = 0; r < rounds; r++) {
      await expect(page.getByText(`${r}/${rounds}`)).toBeVisible();
      await expect(pad).not.toHaveAttribute('data-next', '');
      const box = (await pad.boundingBox())!;
      // Bám theo chấm xanh như bé: nhấn xuống rồi rê tới điểm kế cho tới khi xong chữ.
      for (let i = 0; i < 400; i++) {
        const next = await pad.getAttribute('data-next');
        if (!next) break;
        const [x, y] = next.split(',').map(Number);
        const vb = (await pad.getAttribute('viewBox'))!.split(' ').map(Number);
        const px = box.x + 4 + (x / vb[2]) * (box.width - 8);
        const py = box.y + 4 + (y / vb[3]) * (box.height - 8);
        await page.mouse.move(px, py);
        await page.mouse.down();
        await page.mouse.move(px + 0.5, py);
        if (r === 0 && i === 9) await shot(page, `trace-${level}`);
        await page.mouse.up();
      }
      await expect(pad).toHaveAttribute('data-next', '');
      if (r + 1 < rounds) await expect(page.getByText(`${r + 1}/${rounds}`)).toBeVisible();
    }
    await expectWon(page, 3);
  });
}

test('thoát giữa chừng thì không được thưởng', async ({ page }) => {
  await openGame(page, 'Trốn tìm', 'level1');
  for (let i = 0; i < 5; i++) {
    await expect(page.getByText(`${i}/5`)).toBeVisible();
    const status = page.locator('[role=status][data-answer]');
    await expect(status).not.toContainText('It is');
    await page.getByRole('button', { name: (await status.getAttribute('data-answer'))!, exact: true }).locator('circle').click();
  }
  // Vừa tìm xong con cuối, câu khen còn đang đọc thì bấm thoát.
  await page.getByRole('button', { name: 'Quay lại' }).click();
  await page.waitForTimeout(1500);
  await expect(page.getByText(/Bé nhận được/)).toHaveCount(0);
  await expect(page.getByRole('img', { name: '0 trên 3 sao' })).toHaveCount(6);
});
