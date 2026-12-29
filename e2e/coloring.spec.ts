import { expect, test, type Page } from '@playwright/test';
import { colorTasks, coloringPictures, paintOf, pieceKeys } from '../src/data/coloring';

const picture = (id: string) => coloringPictures.find((p) => p.id === id)!;

async function openColoring(page: Page) {
  await page.goto('/');
  await page.getByRole('button', { name: /Thêm bé mới/ }).click();
  await page.getByPlaceholder(/Tên của bé/).fill('Bi');
  await page.getByRole('button', { name: /Bắt đầu chơi/ }).click();
  await page.getByRole('button', { name: /Tô màu/ }).click();
}

const pick = (page: Page, id: string) => {
  const c = paintOf(id)!;
  return page.getByRole('button', { name: `${c.en} · ${c.vi}`, exact: true }).click();
};

/** Chạm đúng chỗ còn nhìn thấy của mảnh, như ngón tay bé: mảnh có thể bị mảnh khác che giữa. */
async function tapPiece(page: Page, key: string) {
  const at = await page.locator(`[data-piece="${key}"]`).evaluate((el) => {
    const r = el.getBoundingClientRect();
    for (let i = 1; i < 24; i++) for (let j = 1; j < 24; j++) {
      const x = r.left + (r.width * i) / 24;
      const y = r.top + (r.height * j) / 24;
      if ([[0, 0], [5, 0], [-5, 0], [0, 5], [0, -5]].every(([dx, dy]) => document.elementFromPoint(x + dx, y + dy) === el)) return { x, y };
    }
    return null;
  });
  expect(at, `không có chỗ nào đủ rộng để chạm vào ${key}`).not.toBeNull();
  await page.mouse.click(at!.x, at!.y);
}

test('tô tự do: tô, quay lại, tẩy, tô kín thì được thưởng một lần, tải lại vẫn còn, lưu được ảnh', async ({ page }) => {
  await openColoring(page);
  await page.getByRole('button', { name: /ice cream/ }).click();
  const piece = (k: string) => page.locator(`[data-piece="${k}"]`);

  await pick(page, 'pink');
  await tapPiece(page, 'cream.1');
  await expect(piece('cream.1')).toHaveAttribute('data-paint', 'pink');
  await expect(page.getByRole('status')).toContainText('pink ice cream');
  await page.getByRole('button', { name: 'Quay lại một bước' }).click();
  await expect(piece('cream.1')).toHaveAttribute('data-paint', '');

  for (const k of pieceKeys(picture('icecream'))) await tapPiece(page, k);
  await expect(page.getByRole('status')).toContainText('thưởng 2 ⭐');

  await page.getByRole('button', { name: 'Cục tẩy' }).click();
  await tapPiece(page, 'cherry.1');
  await expect(piece('cherry.1')).toHaveAttribute('data-paint', '');
  await pick(page, 'red');
  await tapPiece(page, 'cherry.1');

  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Lưu ảnh về máy' }).click();
  expect((await download).suggestedFilename()).toBe('icecream.png');

  const stars = await page.evaluate(() => JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith('kea.progress.v2.'))!)!).stars);
  expect(stars).toBe(2);

  await page.reload();
  await page.getByRole('button', { name: /Tô màu/ }).click();
  await expect(page.getByRole('img', { name: 'Đã xong' })).toHaveCount(1);
  await page.getByRole('button', { name: /ice cream/ }).click();
  await expect(piece('cherry.1')).toHaveAttribute('data-paint', 'red');
});

test('nghe rồi tô: sai chỗ hoặc sai màu thì không tô, làm hết được 3 sao', async ({ page }) => {
  await openColoring(page);
  await page.getByRole('button', { name: /Nghe rồi tô/ }).click();
  await page.getByRole('button', { name: /house/ }).click();
  const house = picture('house');
  const task = page.getByTestId('coloring-task');
  await expect(task).toHaveText('Color the sky light blue.');

  await tapPiece(page, 'roof.1');
  await expect(page.getByRole('status')).toContainText('Đây là roof');
  await tapPiece(page, 'sky.1');
  await expect(page.getByRole('status')).toContainText('đang cầm màu red');
  await expect(page.locator('[data-piece="sky.1"]')).toHaveAttribute('data-paint', '');

  for (const t of colorTasks(house)) {
    await expect(task).toHaveText(t.en);
    await pick(page, t.paint.id);
    for (const k of pieceKeys(house).filter((x) => x.startsWith(`${t.part}.`))) await tapPiece(page, k);
  }
  await expect(page.getByRole('status')).toContainText('thưởng 3 ⭐');
});

test('mọi mảnh của mọi tranh đều chạm được, bảng màu nằm gọn trong màn hình', async ({ page }) => {
  await openColoring(page);
  for (const p of coloringPictures) {
    await page.getByRole('button', { name: `${p.en} ${p.vi}`, exact: false }).first().click();
    for (const k of pieceKeys(p)) {
      await tapPiece(page, k);
      await expect(page.locator(`[data-piece="${k}"]`)).toHaveAttribute('data-paint', 'red');
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await page.getByRole('button', { name: 'Chọn tranh khác' }).click();
  }
});
