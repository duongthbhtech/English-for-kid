import { expect, test, type Page } from '@playwright/test';

const KEY = 'kea.progress.v2.';
const saved = (page: Page) =>
  page.evaluate((k) => JSON.parse(localStorage.getItem(Object.keys(localStorage).find((x) => x.startsWith(k))!)!), KEY);
const shot = async (page: Page, name: string) => {
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/fb-${name}-${page.viewportSize()!.width}.png`, fullPage: true });
};
const fits = async (page: Page, where: string) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${where} tràn ngang`).toBeLessThanOrEqual(1);

/** Tắt tiếng để câu nói xong ngay, không phải chờ giọng đọc. */
async function openClub(page: Page, stars: number) {
  await page.goto('/');
  await page.getByRole('button', { name: /Thêm bé mới/ }).click();
  await page.getByPlaceholder(/Tên của bé/).fill('Bi');
  await page.getByRole('button', { name: /Bắt đầu chơi/ }).click();
  await expect(page.getByText(/Chọn hòn đảo nào/)).toBeVisible();
  await page.evaluate(([k, n]) => {
    const key = Object.keys(localStorage).find((x) => x.startsWith(k as string))!;
    localStorage.setItem(key, JSON.stringify({ ...JSON.parse(localStorage.getItem(key)!), stars: n }));
  }, [KEY, stars]);
  await page.reload();
  await page.getByRole('button', { name: 'Tắt tiếng' }).click();
  await page.getByRole('button', { name: /Câu lạc bộ bóng đá/ }).click();
}

async function answer(page: Page, right = true) {
  const quiz = page.getByTestId('word-quiz');
  const word = (await quiz.getAttribute('data-answer'))!;
  const target = right ? quiz.locator(`[data-word="${word}"]`) : quiz.locator(`[data-word]:not([data-word="${word}"])`).first();
  await target.click();
}

test('bóng đá: chọn đội, đá trọn một trận, kết quả vào bảng xếp hạng', async ({ page }) => {
  test.setTimeout(100_000);
  await openClub(page, 0);
  await fits(page, 'chọn đội');
  await shot(page, 'pick');
  await page.getByRole('button', { name: 'Chọn G-Liverpool' }).click();
  await fits(page, 'câu lạc bộ');
  await shot(page, 'home');
  await page.getByRole('button', { name: /Vào trận/ }).click();
  const match = page.getByTestId('match');
  await page.waitForTimeout(700);
  await shot(page, 'pitch');
  await page.getByRole('button', { name: /Tua nhanh/ }).click();

  const seen = new Set<string>();
  while (!(await page.getByTestId('match-result').isVisible())) {
    const phase = await match.getAttribute('data-phase', { timeout: 1000 }).catch(() => null);
    if (phase === 'ask' && !(await page.locator('[data-word]:disabled').count())) {
      if (!seen.has('ask')) await shot(page, 'ask');
      await fits(page, 'câu hỏi');
      await answer(page, !seen.has('ask') || Math.random() < 0.8);
    } else if (phase === 'shoot' || phase === 'dive') {
      if (!seen.has(phase)) await shot(page, phase);
      await page.getByRole('button', { name: /\(left\)/ }).click();
      await page.waitForTimeout(600);
      if (!seen.has(phase)) await shot(page, `${phase}-after`);
    } else await page.waitForTimeout(120);
    if (phase) seen.add(phase);
  }
  for (const p of ['ask', 'shoot', 'dive']) expect(seen, p).toContain(p);

  await shot(page, 'result');
  const [my, theirs] = (await page.getByTestId('match-result').getByText(/^\d+ - \d+$/).innerText()).split(' - ').map(Number);
  const { club } = await saved(page);
  expect(club.round).toBe(1);
  expect(club.table.LIV.slice(3)).toEqual([my, theirs]);
  expect(club.lastRound).toHaveLength(10);
  expect(club.coins).toBe(200 + (my > theirs ? 120 : my === theirs ? 70 : 40) + my * 10);
  await page.getByRole('button', { name: 'Về câu lạc bộ' }).click();
  await expect(page.getByText(/Vòng 2\/19/)).toBeVisible();
  await page.getByRole('button', { name: /Bảng/ }).click();
  await expect(page.locator('tbody tr')).toHaveCount(20);
  await expect(page.locator('tr[data-me]')).toContainText('G-Liverpool');
  await fits(page, 'bảng');
  await shot(page, 'table');
});

test('bóng đá: đổi sao, mua và bán cầu thủ, thay người, nâng cấp, tập luyện', async ({ page }) => {
  await openClub(page, 60);
  await page.getByRole('button', { name: 'Chọn G-Coventry' }).click();
  const coins = page.getByTestId('coins');
  await expect(coins).toHaveText(/^200 /);
  for (let i = 0; i < 5; i++) await page.getByRole('button', { name: /Đổi 10 sao/ }).click();
  await expect(coins).toHaveText(/^1200 /);
  expect((await saved(page)).stars).toBe(10);
  await page.getByRole('button', { name: /Nâng cấp Sân tập, 300 xu/ }).click();
  await expect(coins).toHaveText(/^900 /);
  await expect(page.getByText(/Sân tập lên cấp 2/)).toBeVisible();

  await page.getByRole('button', { name: /Mua bán/ }).click();
  await fits(page, 'chợ');
  await shot(page, 'market');
  await page.getByRole('button', { name: 'Tiền đạo', exact: true }).click();
  await page.getByRole('combobox').selectOption({ label: 'G-Everton' });
  const row = page.getByRole('button', { name: /^Mua G-/ }).first();
  const [, name, price] = (await row.getAttribute('aria-label'))!.match(/^Mua (.+), (\d+) xu$/)!;
  await row.click();
  await expect(coins).toHaveText(new RegExp(`^${900 - Number(price)} `));
  expect((await saved(page)).club.squad).toHaveLength(16);

  await page.getByRole('button', { name: /Đội hình/ }).click();
  await page.getByRole('button', { name: /^Tiền đạo:/ }).first().click();
  await page.getByRole('button', { name: `Đưa ${name} vào sân` }).click();
  await expect(page.getByRole('button', { name: new RegExp(`^Tiền đạo: ${name}`) })).toBeVisible();
  await fits(page, 'đội hình');
  await page.waitForTimeout(300);
  await shot(page, 'squad');
  await page.getByRole('button', { name: '3-5-2' }).click();
  await expect(page.getByRole('button', { name: /^Tiền vệ:/ })).toHaveCount(5);

  await page.getByRole('button', { name: /Mua bán/ }).click();
  await page.getByRole('button', { name: /Bán \(sell\)/ }).click();
  page.once('dialog', (d) => d.accept());
  await page.getByRole('button', { name: new RegExp(`^Bán ${name}`) }).click();
  await expect.poll(async () => (await saved(page)).club.squad.length).toBe(15);
  expect((await saved(page)).club.lineup).toHaveLength(11);

  await page.getByRole('button', { name: 'Tập', exact: true }).click();
  await expect(page.getByText(/Còn 3 buổi tập/)).toBeVisible();
  await shot(page, 'train');
  await page.getByRole('button', { name: /^Tập cho/ }).first().click();
  for (let i = 1; i <= 5; i++) {
    await expect(page.getByText(`Câu ${i}/5`)).toBeVisible();
    await answer(page);
  }
  await expect(page.getByTestId('train-result')).toContainText('+2 điểm');
  const { club } = await saved(page);
  expect(club.trainLeft).toBe(2);
  expect(Object.values(club.boost)).toEqual([2]);

  // Tải lại vẫn còn đội.
  await page.reload();
  await page.getByRole('button', { name: /Câu lạc bộ bóng đá/ }).click();
  await expect(page.getByRole('heading', { name: 'G-Coventry' })).toBeVisible();
});

test('bóng đá: hết mùa nhận thưởng rồi sang mùa mới', async ({ page }) => {
  await openClub(page, 0);
  await page.getByRole('button', { name: 'Chọn G-Arsenal' }).click();
  await page.evaluate((k) => {
    const key = Object.keys(localStorage).find((x) => x.startsWith(k))!;
    const p = JSON.parse(localStorage.getItem(key)!);
    p.club = { ...p.club, round: 19, table: { ...p.club.table, ARS: [15, 2, 2, 40, 12] } };
    localStorage.setItem(key, JSON.stringify(p));
  }, KEY);
  await page.reload();
  await page.getByRole('button', { name: /Câu lạc bộ bóng đá/ }).click();
  await expect(page.getByText('Vô địch rồi!')).toBeVisible();
  await page.getByRole('button', { name: /sang mùa 2/ }).click();
  await expect(page.getByText(/Mùa 2 · Vòng 1\/19/)).toBeVisible();
  await expect(page.getByText('🏆 Mùa 1: hạng 1')).toBeVisible();
  await expect(page.getByTestId('coins')).toHaveText(/^1200 /);
});
