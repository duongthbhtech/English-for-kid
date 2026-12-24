import { expect, test, type Page } from '@playwright/test';

/**
 * Đi một vòng qua mọi màn chính và bắt lỗi console.
 *
 * Các test khác chỉ kiểm tra bố cục và hành vi ở từng chỗ. Vòng này trả lời câu
 * khác: có màn nào ném lỗi lúc chạy thật mà không ai thấy không — lỗi kiểu đó
 * trên máy của bé chỉ hiện ra thành "màn hình trắng".
 */
async function enterAsKid(page: Page) {
  await page.goto('/');
  await page.getByRole('button', { name: /Thêm bé mới/ }).click();
  await page.getByPlaceholder(/Tên của bé/).fill('Bi');
  await page.getByRole('button', { name: /Bắt đầu chơi/ }).click();
  await expect(page.getByText(/Chọn hòn đảo nào/)).toBeVisible();
}

test('đi hết các màn chính không có lỗi console', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));

  await enterAsKid(page);

  /** Bấm "Quay lại" cho tới khi về bản đồ — mỗi màn lồng sâu một mức khác nhau. */
  const toMap = async () => {
    const map = page.getByText(/Chọn hòn đảo nào/);
    for (let i = 0; i < 4; i++) {
      if (await map.isVisible()) return;
      await page.getByRole('button', { name: /Quay lại/ }).first().click();
      await page.waitForTimeout(250);
    }
    await expect(map).toBeVisible();
  };

  // Nghe & Hiểu: mở một bài nghe thật
  await page.getByRole('button', { name: /Nghe & Hiểu/ }).click();
  await page.getByRole('button', { name: /Chào bạn mới/ }).click();
  await toMap();

  // Phòng thi: mở đề thi thử dài nhất
  await page.getByRole('button', { name: /Làm đề/ }).click();
  await page.getByRole('button', { name: /Thi thử vào lớp 6 – Lương Thế Vinh/ }).click();
  await expect(page.getByRole('button', { name: /NỘP BÀI/ })).toBeVisible();
  await toMap();

  // Thú cưng
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();
  await toMap();

  // Một chủ đề + bài học đầu tiên
  await page.getByRole('button', { name: /Đảo Động Vật/ }).click();
  await page.getByRole('button', { name: /Thẻ học từ mới — chơi tự do/ }).click();
  await expect(page.getByRole('button', { name: /Nghe từ/ })).toBeVisible();

  expect(errors, `có lỗi console:\n${errors.join('\n')}`).toEqual([]);
});
