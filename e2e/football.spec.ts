import { expect, test, type Locator, type Page } from '@playwright/test';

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
  await page.getByRole('button', { name: /Siêu khó/ }).click();
  expect((await saved(page)).club.quiz).toBe(3);
  await page.getByRole('button', { name: /Vào trận/ }).click();
  const match = page.getByTestId('match');
  await page.waitForTimeout(700);
  await shot(page, 'pitch');

  const seen = new Set<string>();
  while (!(await page.getByTestId('match-result').isVisible())) {
    const phase = await match.getAttribute('data-phase', { timeout: 1000 }).catch(() => null);
    // Trả lời xong thì câu hỏi còn hiện thêm một lúc: chỉ bấm câu đang chờ, và mỗi câu một lần.
    const waiting = phase === 'ask' ? await page.locator('[data-testid="word-quiz"]:has([data-word]:enabled)').count() : 0;
    if (waiting) {
      if (!seen.has('ask')) await shot(page, 'ask');
      await fits(page, 'câu hỏi');
      await answer(page, !seen.has('ask') || Math.random() < 0.8);
      await expect(page.locator('[data-word]:enabled')).toHaveCount(0);
    } else if (phase === 'shoot' || phase === 'dive') {
      if (!seen.has(phase)) await shot(page, phase);
      await page.getByRole('button', { name: /\(left\)/ }).click();
      await page.waitForTimeout(600);
      if (!seen.has(phase)) await shot(page, `${phase}-after`);
    } else if (phase === 'ask') {
      // Trả lời sai thì phải tự bấm mới đi tiếp.
      await page.getByRole('button', { name: 'Đã hiểu, tiếp tục' }).click({ timeout: 300 }).catch(() => {});
      await page.waitForTimeout(120);
    } else {
      // Nút tua có thể biến mất ngay lúc bấm vì cơ hội vừa tới; vòng sau bấm lại.
      await page.getByRole('button', { name: /Tua nhanh/ }).click({ timeout: 300 }).catch(() => {});
      await page.waitForTimeout(120);
    }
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
  const size = (await saved(page)).club.squad.length;
  const row = page.getByRole('button', { name: /^Mua G-/ }).first();
  const [, name, price] = (await row.getAttribute('aria-label'))!.match(/^Mua (.+), (\d+) xu$/)!;
  await row.click();
  await expect(coins).toHaveText(new RegExp(`^${900 - Number(price)} `));
  expect((await saved(page)).club.squad).toHaveLength(size + 1);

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
  await expect.poll(async () => (await saved(page)).club.squad.length).toBe(size);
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

async function drag(page: Page, from: Locator, to: Locator) {
  await from.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  const a = (await from.boundingBox())!;
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
  await page.mouse.down();
  // Chỗ thả nằm ngoài màn hình (điện thoại nhỏ): đưa tới sát mép cho trang tự cuộn, như bé làm.
  const height = page.viewportSize()!.height;
  const middle = async () => { const r = (await to.boundingBox())!; return r.y + r.height / 2; };
  for (const [edge, hidden] of [[100, (y: number) => y < 140], [height - 20, (y: number) => y > height - 65]] as const) {
    if (!hidden(await middle())) continue;
    await page.mouse.move(a.x + a.width / 2, edge, { steps: 5 });
    await expect.poll(async () => hidden(await middle()), { intervals: [50] }).toBe(false);
    await page.mouse.move(a.x + a.width / 2, height / 2);
  }
  const b = (await to.boundingBox())!;
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 });
  await shot(page, 'drag');
  await page.mouse.up();
}

test('bóng đá: kéo thả để đổi chỗ và thay người, thả ra ngoài thì không đổi', async ({ page }) => {
  await openClub(page, 0);
  await page.getByRole('button', { name: 'Chọn G-Liverpool' }).click();
  await page.getByRole('button', { name: 'Đội hình', exact: true }).click();
  const at = (id: string) => page.locator(`[data-drop="${id}"]`);
  const lineup = async (): Promise<number[]> => (await saved(page)).club.lineup;
  const start = await lineup();

  // Đổi chỗ hai người trên sân.
  await drag(page, at('slot-5'), at('slot-8'));
  const swapped = [...start];
  [swapped[5], swapped[8]] = [start[8], start[5]];
  await expect.poll(lineup).toEqual(swapped);
  // Kéo không được tính là bấm: bảng chọn người không mở ra.
  await expect(page.getByText(/^Chọn ai đá/)).toHaveCount(0);

  // Dự bị vào sân, rồi kéo người trên sân xuống ghế dự bị.
  const sub = Number((await page.locator('[data-drop^="bench-"]').first().getAttribute('data-drop'))!.slice(6));
  await drag(page, at(`bench-${sub}`), at('slot-10'));
  await expect.poll(async () => (await lineup())[10]).toBe(sub);
  await expect(at(`bench-${start[10]}`)).toBeVisible();
  await drag(page, at('slot-10'), at(`bench-${start[10]}`));
  await expect.poll(async () => (await lineup())[10]).toBe(start[10]);

  // Thả vào giữa bãi cỏ trống thì trở về chỗ cũ.
  const before = await lineup();
  const box = (await at('slot-0').boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x - 60, box.y + 10, { steps: 5 });
  await page.mouse.up();
  expect(await lineup()).toEqual(before);

  // Bấm vẫn mở danh sách chọn như trước.
  await at('slot-0').click();
  await expect(page.getByText(/^Chọn ai đá thủ môn/)).toBeVisible();
});
