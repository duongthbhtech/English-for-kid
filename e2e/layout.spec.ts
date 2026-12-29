import { expect, test, type Page } from '@playwright/test';
import { lqdExams } from '../src/data/lqdExams';

/** Mọi nút bấm phải nằm trọn trong khung nhìn và không bị phần tử khác che. */
async function expectTappable(page: Page, name: string | RegExp, opts: { enabled?: boolean } = {}) {
  const { enabled = true } = opts;
  const btn = page.getByRole('button', { name });
  await expect(btn).toBeVisible();
  const box = await btn.boundingBox();
  const vp = page.viewportSize()!;
  expect(box, `không đo được nút ${name}`).not.toBeNull();
  expect.soft(box!.x, `nút "${name}" tràn ra mép trái`).toBeGreaterThanOrEqual(0);
  expect.soft(box!.x + box!.width, `nút "${name}" tràn ra mép phải`).toBeLessThanOrEqual(vp.width);
  expect.soft(box!.height, `nút "${name}" cao dưới 44px, khó bấm`).toBeGreaterThanOrEqual(44);
  // Playwright tự kiểm tra bị che / ngoài tầm khi click (chỉ với nút đang bật).
  if (enabled) await btn.click({ trial: true });
}

async function enterAsKid(page: Page) {
  await page.goto('/');
  await page.getByRole('button', { name: /Thêm bé mới/ }).click();
  await page.getByPlaceholder(/Tên của bé/).fill('Bi');
  await page.getByRole('button', { name: /Bắt đầu chơi/ }).click();
  await expect(page.getByText(/Chọn hòn đảo nào/)).toBeVisible();
}

test('trang không bao giờ cuộn ngang', async ({ page }) => {
  await enterAsKid(page);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow, 'bản đồ bị tràn ngang').toBeLessThanOrEqual(1);
});

test('màn đăng nhập: nút vừa khung hình', async ({ page }) => {
  await page.goto('/');
  await expectTappable(page, /Thêm bé mới/);
  await expectTappable(page, /Bố mẹ \/ Giáo viên/);
  await page.getByRole('button', { name: /Thêm bé mới/ }).click();
  await page.getByPlaceholder(/Tên của bé/).fill('Bi');
  await expectTappable(page, /Bắt đầu chơi/);
});

// Hồi quy: thanh nút sau khi nộp bài dùng `justify-center` không `flex-wrap`,
// nên trên máy 360px hai nút tràn ra cả hai mép và không bấm được.
test('làm đề: nộp bài xong vẫn bấm được mọi nút', async ({ page }) => {
  await enterAsKid(page);
  await page.getByRole('button', { name: /Làm đề/ }).click();
  await page.getByRole('button', { name: /Đề tổng hợp/ }).click();
  await expect(page.getByRole('button', { name: /NỘP BÀI/ })).toBeVisible();

  // trả lời hết rồi nộp
  const choices = page.locator('button.min-h-\\[52px\\]');
  const n = await choices.count();
  for (let i = 0; i < n; i++) await choices.nth(i).click();
  page.once('dialog', (d) => d.accept());
  await page.getByRole('button', { name: /NỘP BÀI/ }).click();

  await expect(page.getByText(/điểm/).first()).toBeVisible();

  await expectTappable(page, /^Đề khác$/);
  await expectTappable(page, /Làm lại/);
  await expectTappable(page, /Đề mới/);
  

  // bấm Làm lại phải quay về trạng thái đang làm bài, giữ nguyên câu hỏi
  const before = await choices.allTextContents();
  expect(before).toHaveLength(n);
  await page.getByRole('button', { name: /Làm lại/ }).click();
  await expect(page.getByRole('button', { name: /NỘP BÀI/ })).toBeVisible();
  expect(await choices.allTextContents()).toEqual(before);
});

test('nghe hiểu: nút điều khiển không tràn', async ({ page }) => {
  await enterAsKid(page);
  await page.getByRole('button', { name: /Nghe & Hiểu/ }).click();
  await page.getByRole('button', { name: /Chào bạn mới/ }).click();
  await expectTappable(page, /Nghe cả bài/);
  await expectTappable(page, /Xem lời thoại/);
  await expectTappable(page, /Bản dịch/);
});

test('game: thanh nút dưới cùng không tràn', async ({ page }) => {
  await enterAsKid(page);
  await page.getByRole('button', { name: /Quán Kem/ }).click();
  // Nhãn "— chơi tự do" phân biệt với bước 1 của bài học cùng tên.
  await page.getByRole('button', { name: /Thẻ học từ mới — chơi tự do/ }).click();
  // "Trước" cố ý bị khoá ở thẻ đầu tiên — chỉ kiểm kích thước, không bấm thử.
  await expectTappable(page, /Trước/, { enabled: false });
  await expectTappable(page, /Tiếp theo/);
  await expectTappable(page, /Nghe từ/);
});

test('thi thử vào 6: đồng hồ chạy, ô tự gõ dùng được, nút không tràn', async ({ page }) => {
  await enterAsKid(page);
  await page.getByRole('button', { name: /Làm đề/ }).click();
  await page.getByRole('button', { name: /Thi thử vào lớp 6 – Nguyễn Tất Thành/ }).click();

  // đồng hồ đếm ngược thật
  const clock = page.locator('span.tabular-nums');
  await expect(clock).toBeVisible();
  const t0 = await clock.textContent();
  await page.waitForTimeout(1500);
  expect(await clock.textContent()).not.toBe(t0);

  // ô điền từ và ô viết đoạn gõ được
  const blank = page.getByLabel(/điền một từ vào chỗ trống \(19\)/);
  await blank.fill('to');
  await expect(blank).toHaveValue('to');

  const para = page.getByLabel(/favourite subject/);
  await para.fill('My favourite subject is science because we do experiments.');
  await expect(page.getByText(/9 từ|từ ·/).first()).toBeVisible();

  // nộp bài rồi kiểm nút
  page.once('dialog', (d) => d.accept());
  await page.getByRole('button', { name: /NỘP BÀI/ }).click();
  await expect(page.getByText(/Bài mẫu/).first()).toBeVisible();
  await expectTappable(page, /^Đề khác$/);
  await expectTappable(page, /Làm lại/);
});

test('phòng ấp: trứng mới chỉ ủ được, có đếm ngược giữa hai lần', async ({ page }) => {
  await enterAsKid(page);
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();
  await expect(page.getByText(/Tiến độ ấp/)).toBeVisible();

  // Còn là trứng thì các phòng khác chưa mở.
  await expect(page.getByRole('button', { name: /Nhà tắm/ })).toHaveCount(0);
  await expectTappable(page, /Ủ ấm cho trứng/);

  await page.getByRole('button', { name: /Ủ ấm cho trứng/ }).click();
  await expect(page.getByText(/Keep me warm/)).toBeVisible();
  // Bấm xong phải chờ — nút chuyển sang đếm ngược và bị khoá.
  const waiting = page.getByRole('button', { name: /Trứng đang nghỉ/ });
  await expect(waiting).toBeVisible();
  await expect(waiting).toBeDisabled();
});

test('nhà thú cưng: 5 phòng + 5 chỉ số không tràn trên máy hẹp', async ({ page }) => {
  await enterAsKid(page);
  // Cho trứng nở sẵn để kiểm phần nhà cửa.
  await page.evaluate(() => {
    const key = Object.keys(localStorage).find((k) => k.startsWith('kea.progress.v2.'))!;
    const p = JSON.parse(localStorage.getItem(key)!);
    localStorage.setItem(key, JSON.stringify({ ...p, pet: { ...p.pet, carePoints: 30 } }));
  });
  // Phiên đăng nhập lưu ở localStorage nên reload xong vẫn vào thẳng bản đồ.
  await page.reload();
  await expect(page.getByText(/Chọn hòn đảo nào/)).toBeVisible();
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();
  await expect(page.getByText(/Nhà của/)).toBeVisible();

  // Hai hàng 5 ô (phòng và chỉ số) là chỗ dễ tràn nhất ở khổ 360px.
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow, 'nhà thú cưng bị tràn ngang').toBeLessThanOrEqual(1);

  for (const room of ['Nhà tắm', 'Sân chơi', 'Bếp']) {
    await expectTappable(page, new RegExp(room));
  }

  await page.getByRole('button', { name: /Sân chơi/ }).click();
  await expectTappable(page, /Chơi cùng/);
});

test('lộ trình bài học: 10 bài, bài 2 còn khoá, không tràn ngang', async ({ page }) => {
  await enterAsKid(page);
  await page.getByRole('button', { name: /Đảo Động Vật/ }).click();

  await expect(page.getByText(/Lộ trình bài học/)).toBeVisible();
  await expect(page.getByText(/Bài 1\. 🐱 Thú cưng quanh nhà/)).toBeVisible();
  await expect(page.getByText(/Bài 10\./)).toBeVisible();
  await expect(page.getByText(/Xong bài 1 là mở bài này/)).toBeVisible();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow, 'lộ trình bài học bị tràn ngang').toBeLessThanOrEqual(1);

  await expectTappable(page, /Bước 1/);
});

// Hồi quy: đồng hồ cũ đếm nhịp setInterval nên chạy chậm khi tab ở nền và
// về đủ giờ khi tải lại trang. Nay tính từ mốc giờ thật đã lưu.
test('đồng hồ thi đếm theo giờ thật, tải lại trang vẫn đúng chỗ', async ({ page }) => {
  await enterAsKid(page);
  await page.getByRole('button', { name: /Làm đề/ }).click();
  await page.getByRole('button', { name: /Thi thử vào lớp 6 – Cầu Giấy/ }).click();

  const clock = page.locator('span.tabular-nums');
  await expect(clock).toBeVisible();
  const toSec = (t: string) => {
    const [m, s] = t.split(':').map(Number);
    return m * 60 + s;
  };

  const first = toSec((await clock.textContent())!);
  expect(first).toBeLessThanOrEqual(45 * 60);
  expect(first).toBeGreaterThan(45 * 60 - 5);

  await page.waitForTimeout(2200);
  const second = toSec((await clock.textContent())!);
  expect(second, 'đồng hồ không chạy').toBeLessThan(first);

  // Tải lại trang: phải TIẾP TỤC chứ không về đủ 45 phút.
  await page.reload();
  await expect(page.getByText(/Chọn hòn đảo nào/)).toBeVisible();
  await page.getByRole('button', { name: /Làm đề/ }).click();
  await page.getByRole('button', { name: /Thi thử vào lớp 6 – Cầu Giấy/ }).click();

  const afterReload = toSec((await page.locator('span.tabular-nums').textContent())!);
  expect(afterReload, 'tải lại trang làm đồng hồ về đủ giờ').toBeLessThanOrEqual(second);
});

test('TOEFL Primary: phần nghe có nút loa, không lộ lời thoại, nộp bài chấm đúng', async ({ page }) => {
  await enterAsKid(page);
  await page.getByRole('button', { name: /Làm đề/ }).click();
  await page.getByRole('button', { name: /Luyện TOEFL Primary – Đề 1/ }).click();

  // Có đồng hồ 40 phút
  await expect(page.locator('span.tabular-nums')).toBeVisible();

  // Phần Nghe: mỗi câu có nút loa, và lời thoại KHÔNG được hiện ra chữ.
  await expect(page.getByRole('button', { name: /Nghe câu hỏi/ }).first()).toBeVisible();
  await expect(page.getByText('The boy is brushing his teeth.')).toHaveCount(0);

  // Phần Đọc thì ngược lại: bài đọc hiện ra để bé đọc.
  await expect(page.getByText(/Thank you for the birthday present/)).toBeVisible();

  // Trả lời đúng một câu đọc rồi nộp, xem có chấm và hiện giải thích không.
  await page.getByRole('button', { name: /^A red bicycle$/ }).click();
  page.once('dialog', (d) => d.accept());
  await page.getByRole('button', { name: /NỘP BÀI/ }).click();
  await expect(page.getByText(/I love the red bicycle very much/).first()).toBeVisible();

  // Sau khi nộp, lời thoại phần nghe mới hiện trong giải thích cho người lớn soát.
  await expect(page.getByText(/The boy is brushing his teeth/).first()).toBeVisible();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow, 'đề TOEFL làm tràn ngang').toBeLessThanOrEqual(1);
});

for (const lqd of lqdExams) {
  test(`${lqd.title}: có sẵn trong Làm đề, làm đúng hết được 40/40`, async ({ page }) => {
    await enterAsKid(page);
    await page.getByRole('button', { name: /Làm đề/ }).click();
    await page.getByRole('button', { name: new RegExp(lqd.title) }).click();

    // Các câu hiện đúng thứ tự trong đề, nên lần thứ n của một nhãn là câu thứ n có nhãn đó.
    const seen = new Map<string, number>();
    for (const q of lqd.sections.flatMap((s) => s.questions)) {
      const right = q.choices.find((c) => c.id === q.answerId)!.label;
      await page.getByRole('button', { name: right, exact: true }).nth(seen.get(right) ?? 0).click();
      for (const c of q.choices) seen.set(c.label, (seen.get(c.label) ?? 0) + 1);
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, 'đề Lê Quý Đôn làm tràn ngang').toBeLessThanOrEqual(1);

    await page.getByRole('button', { name: /NỘP BÀI/ }).click();
    await expect(page.getByText(/40\s*\/\s*40/).first()).toBeVisible();
    await expect(page.getByText('Bé được thưởng 10 ⭐')).toBeVisible();
    const stars = await page.evaluate(() => {
      const k = Object.keys(localStorage).find((x) => x.startsWith('kea.progress.v2.'))!;
      return JSON.parse(localStorage.getItem(k)!).stars as number;
    });
    expect(stars, 'số sao báo trên màn hình phải là số sao được cộng').toBe(10);
  });
}

test('thử thách lớp 5: có mục riêng, bài dài mở được và chấm đúng', async ({ page }) => {
  await enterAsKid(page);
  await page.getByRole('button', { name: /Nghe & Hiểu/ }).click();
  const heading = page.getByText('Thử thách lớp 5 🔥');
  await expect(heading).toBeVisible();
  // Phải nằm trong màn hình đầu tiên, không bắt bé cuộn mới thấy.
  const box = await heading.boundingBox();
  expect(box!.y, 'mục lớp 5 rơi xuống dưới màn hình đầu').toBeLessThan(page.viewportSize()!.height);

  await page.getByRole('button', { name: /Mười phút cuối trận/ }).click();
  await expectTappable(page, /Nghe cả bài/);

  // Lời thoại phải ẩn cho tới khi bé tự bấm xem.
  await expect(page.getByText('their defenders are much taller than us', { exact: false })).toHaveCount(0);
  await page.getByRole('button', { name: /Xem lời thoại/ }).click();
  await expect(page.getByText('their defenders are much taller than us', { exact: false }).first()).toBeVisible();

  // Trả lời đúng cả 4 câu rồi kiểm điểm.
  for (const label of [
    /Vì hậu vệ đối phương cao hơn/,
    /Chạy sau lưng hậu vệ/,
    /Vì mất bóng thì đối phương sẽ ghi thêm bàn/,
    /Hoà 2-2/,
  ]) {
    await page.getByRole('button', { name: label }).click();
  }
  await page.getByRole('button', { name: /Chấm bài|NỘP BÀI|Kiểm tra/ }).click();
  await expect(page.getByText('4/4')).toBeVisible();
});
