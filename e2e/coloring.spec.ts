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

test('chạm để tô: tô, quay lại, tẩy, tô kín thì được thưởng một lần, tải lại vẫn còn, lưu được ảnh', async ({ page }) => {
  await openColoring(page);
  await page.getByRole('button', { name: 'Chạm để tô' }).click();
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
  await page.getByRole('button', { name: 'Chạm để tô' }).click();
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
  test.setTimeout(90_000);
  await openColoring(page);
  await page.getByRole('button', { name: 'Chạm để tô' }).click();
  for (const p of coloringPictures) {
    await page.getByRole('button', { name: `${p.en} ${p.vi}`, exact: true }).click();
    for (const k of pieceKeys(p)) {
      await tapPiece(page, k);
      await expect(page.locator(`[data-piece="${k}"]`)).toHaveAttribute('data-paint', 'red');
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await page.getByRole('button', { name: 'Chọn tranh khác' }).click();
  }
});

/** Màu của nét bút tại một điểm trên khung 300×300. */
const inkAt = (page: Page, x: number, y: number) =>
  page.locator('canvas[aria-label^="Giấy tô"]').evaluate((c, [px, py]) => {
    const [r, g, b, a] = (c as HTMLCanvasElement).getContext('2d')!.getImageData(px * 3, py * 3, 1, 1).data;
    return { r, g, b, a };
  }, [x, y]);

async function drag(page: Page, points: [number, number][]) {
  const box = (await page.locator('canvas[aria-label^="Giấy tô"]').boundingBox())!;
  const at = ([x, y]: [number, number]) => [box.x + (x / 300) * box.width, box.y + (y / 300) * box.height] as const;
  await page.mouse.move(...at(points[0]));
  await page.mouse.down();
  for (const p of points.slice(1)) await page.mouse.move(...at(p), { steps: 6 });
  await page.mouse.up();
}

test('bút màu: tô bằng tay không lem, tẩy, quay lại, tô đủ thì được thưởng, mở lại vẫn còn', async ({ page }) => {
  await openColoring(page);
  await page.getByRole('button', { name: /gummy bear gấu kẹo dẻo/ }).click();
  await expect(page.getByRole('status')).toContainText('rê ngón tay');

  // Đặt bút trong đầu gấu rồi kéo ra tận nền: chỉ đầu có màu.
  await drag(page, [[110, 70], [150, 70], [290, 70]]);
  expect((await inkAt(page, 150, 70)).a).toBeGreaterThan(80);
  expect((await inkAt(page, 270, 90)).a).toBe(0);
  await expect(page.getByRole('status')).toContainText('head · cái đầu');

  // Tô nền đi ngang qua chỗ cái đầu: đầu nằm trên nên không bị dính màu xanh.
  await page.getByRole('button', { name: 'Bút to' }).click();
  await pick(page, 'blue');
  await drag(page, [[10, 110], [290, 110]]);
  expect((await inkAt(page, 20, 110)).b).toBeGreaterThan(180);
  expect((await inkAt(page, 150, 118)).a).toBe(0);

  await page.getByRole('button', { name: 'Quay lại một bước' }).click();
  await expect.poll(async () => (await inkAt(page, 20, 110)).a).toBe(0);
  await page.getByRole('button', { name: 'Cục tẩy' }).click();
  await drag(page, [[120, 70], [180, 70]]);
  expect((await inkAt(page, 150, 70)).a).toBe(0);

  await page.getByRole('button', { name: 'Xong rồi' }).click();
  await expect(page.getByRole('status')).toContainText('tô thêm chút nữa');

  await pick(page, 'red');
  const rows = (x0: number, x1: number, y0: number, y1: number) => {
    const out: [number, number][] = [];
    for (let y = y0, i = 0; y <= y1; y += 26, i++) out.push(...((i % 2 ? [[x1, y], [x0, y]] : [[x0, y], [x1, y]]) as [number, number][]));
    return out;
  };
  await drag(page, [[60, 8], ...rows(4, 296, 14, 296)]);
  await drag(page, [[150, 60], ...rows(80, 220, 50, 140)]);
  await page.getByRole('button', { name: 'Xong rồi' }).click();
  await expect(page.getByRole('status')).toContainText('thưởng 3 ⭐');

  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Lưu ảnh về máy' }).click();
  expect((await download).suggestedFilename()).toBe('gummy.png');

  await page.getByRole('button', { name: 'Chọn tranh khác' }).click();
  await expect(page.getByRole('button', { name: /gummy bear gấu kẹo dẻo/ }).locator('img')).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: /Tô màu/ }).click();
  await page.getByRole('button', { name: /gummy bear gấu kẹo dẻo/ }).click();
  await expect.poll(async () => (await inkAt(page, 20, 110)).a).toBeGreaterThan(80);
});

test('thêm ảnh từ máy: thành tranh nét, tô không lem, tải lại vẫn còn, xoá được', async ({ page }) => {
  await openColoring(page);
  // Ảnh màu tự vẽ: vòng tròn hồng viền đen trên nền xanh.
  const png = await page.evaluate(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 600;
    const x = c.getContext('2d')!;
    x.fillStyle = '#8fd0f0';
    x.fillRect(0, 0, 600, 600);
    x.beginPath();
    x.arc(300, 300, 160, 0, 7);
    x.fillStyle = '#ff8cc0';
    x.fill();
    x.lineWidth = 8;
    x.stroke();
    return c.toDataURL('image/png').split(',')[1];
  });
  await page.getByLabel(/Thêm ảnh để tô/).setInputFiles({ name: 'anh.png', mimeType: 'image/png', buffer: Buffer.from(png, 'base64') });
  await expect(page.locator('main img')).toBeVisible();

  await page.getByRole('button', { name: 'Bút to' }).click();
  await drag(page, [[150, 150], [290, 150]]);
  expect((await inkAt(page, 180, 150)).a).toBeGreaterThan(80);
  expect((await inkAt(page, 260, 150)).a).toBe(0);
  await page.getByRole('button', { name: 'Cục tẩy' }).click();
  await drag(page, [[140, 150], [160, 150]]);
  expect((await inkAt(page, 150, 150)).a).toBe(0);
  expect((await inkAt(page, 200, 150)).a).toBeGreaterThan(80);

  await page.getByRole('button', { name: 'Chọn tranh khác' }).click();
  const mine = page.getByRole('button', { name: /my picture/ });
  // Trang cất tranh xong mới quay về; máy đang bận thì việc này có khi quá 5 giây.
  await expect(mine.locator('img')).toHaveCount(2, { timeout: 20_000 });
  await page.reload();
  await page.getByRole('button', { name: /Tô màu/ }).click();
  await expect(mine.locator('img')).toHaveCount(2);
  await page.getByRole('button', { name: 'Xoá tranh này' }).click();
  await page.getByRole('button', { name: /Bấm lần nữa/ }).click();
  await expect(mine).toHaveCount(0);
});
