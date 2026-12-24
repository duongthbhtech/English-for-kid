import { expect, test, type Page } from '@playwright/test';

async function enterAsKid(page: Page) {
  await page.goto('/');
  await page.getByRole('button', { name: /Thêm bé mới/ }).click();
  await page.getByPlaceholder(/Tên của bé/).fill('Bi');
  await page.getByRole('button', { name: /Bắt đầu chơi/ }).click();
  await expect(page.getByText(/Chọn hòn đảo nào/)).toBeVisible();
}

/** Sửa thẳng hồ sơ trong localStorage rồi tải lại — nhanh hơn chơi để kiếm sao. */
async function giveStars(page: Page, stars: number) {
  await page.evaluate((n) => {
    const k = Object.keys(localStorage).find((x) => x.startsWith('kea.progress.v2.'))!;
    const p = JSON.parse(localStorage.getItem(k)!);
    localStorage.setItem(k, JSON.stringify({ ...p, stars: n }));
  }, stars);
  await page.reload();
}

test('bảng thú: khoá thì hiện điều kiện, đủ sao thì nhận được trứng và bế con mới', async ({ page }) => {
  await enterAsKid(page);
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();

  await expect(page.getByText('🐾 Bảng thú')).toBeVisible();
  await expect(page.getByText('đã có 1/10')).toBeVisible();

  // Gấu trúc còn khoá: phải nói rõ cần gì và bé đang có bao nhiêu.
  const panda = page.getByTestId('pet-panda');
  await expect(panda.getByText('Cần 20 ngôi sao')).toBeVisible();
  await expect(panda.getByText('0/20')).toBeVisible();
  await expect(panda.getByRole('button', { name: /Nhận trứng/ })).toHaveCount(0);

  // Kỳ lân cần nhiều sao hơn hẳn, vẫn phải khoá sau khi gấu trúc đã mở.
  await expect(page.getByTestId('pet-unicorn').getByText('Cần 80 ngôi sao')).toBeVisible();

  await giveStars(page, 25);
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();
  await expect(panda.getByText('Cần 20 ngôi sao')).toHaveCount(0);
  await expect(page.getByTestId('pet-unicorn').getByText('Cần 80 ngôi sao')).toBeVisible();

  await panda.getByRole('button', { name: /Nhận trứng/ }).click();

  // Nhận xong: thành 2 con, con mới đang được bế và vẫn là trứng.
  await expect(page.getByText('đã có 2/10')).toBeVisible();
  await expect(panda.getByText('Đang bế 💛')).toBeVisible();
  await expect(page.getByRole('button', { name: /Ủ ấm cho trứng/ })).toBeVisible();

  // Đổi về con cũ thì phòng thú theo con cũ, không còn là trứng.
  await page.getByTestId('pet-dog').getByRole('button', { name: 'Bế con này' }).click();
  await expect(page.getByRole('button', { name: /Ủ ấm cho trứng/ })).toHaveCount(1);
  await expect(page.getByText('đã có 2/10')).toBeVisible();
});

test('đàn thú sống qua lần tải lại trang', async ({ page }) => {
  await enterAsKid(page);
  await giveStars(page, 25);
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();
  await page.getByTestId('pet-panda').getByRole('button', { name: /Nhận trứng/ }).click();
  await expect(page.getByText('đã có 2/10')).toBeVisible();

  await page.reload();
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();
  await expect(page.getByText('đã có 2/10')).toBeVisible();
});
