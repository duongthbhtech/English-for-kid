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

test('thú diễn lại hành động vừa bấm rồi về đứng yên', async ({ page }) => {
  test.setTimeout(60_000); // bốn màn diễn nối nhau, máy bận thì quá 30 giây
  await enterAsKid(page);
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();

  // Cho nở trứng trước, chứ trứng thì chưa có phòng nào khác.
  await page.evaluate(() => {
    const k = Object.keys(localStorage).find((x) => x.startsWith('kea.progress.v2.'))!;
    const p = JSON.parse(localStorage.getItem(k)!);
    const pet = { ...p.pet, carePoints: 40 };
    localStorage.setItem(k, JSON.stringify({ ...p, pet, pets: [pet], activePet: pet.species }));
  });
  await page.reload();
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();

  const avatar = page.locator('svg[data-doing]').first();
  await expect(avatar).toHaveAttribute('data-doing', 'idle');

  for (const [room, action, doing] of [
    ['Nhà tắm', 'Tắm cho bé', 'bath'],
    ['Phòng ngủ', 'Đi ngủ', 'sleep'],
    ['Sân chơi', 'Chơi cùng', 'play'],
    ['Vệ sinh', 'Đi vệ sinh', 'toilet'],
  ] as const) {
    await expect(avatar).toHaveAttribute('data-doing', 'idle', { timeout: 7000 });
    await page.getByRole('button', { name: new RegExp(room) }).first().click();
    await page.getByRole('button', { name: new RegExp(action) }).first().click();
    await expect(avatar, `bấm ${action} mà thú không diễn`).toHaveAttribute('data-doing', doing);
  }

  // Diễn xong thì tự về đứng yên, không kẹt mãi ở một hành động.
  await expect(avatar).toHaveAttribute('data-doing', 'idle', { timeout: 7000 });
});

test('mua phụ kiện và sticker thì thấy ngay ở chỗ thú, tải lại vẫn còn', async ({ page }) => {
  await enterAsKid(page);
  await giveStars(page, 60);
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();

  await page.getByRole('button', { name: 'Mũ nón' }).click();
  await page.getByRole('button', { name: /Mũ quý ông/ }).click();
  await page.getByRole('button', { name: 'Hào quang' }).click();
  await page.getByRole('button', { name: /Tim bay/ }).click();
  await page.getByRole('button', { name: /Cầu vồng/ }).last().click();

  const pet = page.getByRole('button', { name: /Vuốt ve/ });
  const check = async () => {
    await expect(pet.locator('text', { hasText: '🎩' })).toBeVisible();
    await expect(page.getByTestId('pet-aura')).toContainText('💖');
    await expect(page.getByRole('img', { name: 'Sticker Cầu vồng' })).toBeVisible();
  };
  await check();
  await page.reload();
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();
  await check();

  // Bấm món đang mặc thì cởi ra.
  await page.getByRole('button', { name: 'Mũ nón' }).click();
  await page.getByRole('button', { name: /Mũ quý ông/ }).click();
  await expect(pet.locator('text', { hasText: '🎩' })).toHaveCount(0);
});

test('mua dần bộ cầu thủ rồi mặc cả bộ, cởi cả bộ', async ({ page }) => {
  await enterAsKid(page);
  await giveStars(page, 60);
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();

  await page.getByRole('button', { name: 'Cầu thủ', exact: true }).click();
  const set = page.getByTestId('costume-set');
  await expect(set).toContainText('đã có 0/3');
  for (const name of [/Băng đô thể thao/, /Áo cầu thủ số 10/, /Quả bóng đá/]) {
    await set.getByRole('button', { name }).click();
  }
  await expect(set).toContainText('đã có 3/3');

  const pet = page.getByRole('button', { name: /Vuốt ve/ });
  await expect(pet.locator('text', { hasText: '⚽' })).toBeVisible();
  await expect(pet.locator('text', { hasText: '10' })).toBeVisible();
  await set.getByRole('button', { name: /Cởi cả bộ/ }).click();
  await expect(pet.locator('text')).toHaveCount(0);
  await set.getByRole('button', { name: /Mặc cả bộ/ }).click();
  await expect(pet.locator('text', { hasText: '⚽' })).toBeVisible();
});

test('hồ sơ thử nghiệm: mở sẵn mọi thứ và không đụng tới hồ sơ của bé', async ({ page }) => {
  // Hồ sơ thật của bé, có đúng 0 sao.
  await enterAsKid(page);
  await page.getByRole('button', { name: /Đổi người chơi/ }).click();

  await page.getByRole('button', { name: /Bố mẹ \/ Giáo viên/ }).click();
  await page.getByLabel('Tên đăng nhập').fill('admin');
  await page.getByLabel('Mật khẩu').fill('admin123');
  await page.getByRole('button', { name: /Đăng nhập/ }).click();
  await page.getByRole('button', { name: /Cài đặt/ }).click();
  await page.getByRole('button', { name: /Tạo \/ làm mới hồ sơ thử nghiệm/ }).click();
  await page.getByRole('button', { name: /Thoát/ }).click();

  await page.getByRole('button', { name: /Thử nghiệm/ }).click();
  await expect(page.getByText('999')).toBeVisible();
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();
  await expect(page.getByText('đã có 4/10')).toBeVisible();
  // Đủ sao và đủ bài học nên không còn loài nào bị khoá.
  await expect(page.getByTestId('pet-unicorn').getByText('Cần 80 ngôi sao')).toHaveCount(0);

  // Hồ sơ của bé vẫn nguyên 0 sao.
  await page.getByRole('button', { name: /Quay lại|Về bản đồ/ }).first().click();
  await page.getByRole('button', { name: /Đổi người chơi/ }).click();
  await page.getByRole('button', { name: /Bi\b/ }).click();
  await expect(page.getByText('999')).toHaveCount(0);
});

test('mua đồ cho phòng: trừ sao, thú chơi đúng món đó, cả đàn dùng chung và tải lại vẫn còn', async ({ page }) => {
  await enterAsKid(page);
  await page.evaluate(() => {
    const k = Object.keys(localStorage).find((x) => x.startsWith('kea.progress.v2.'))!;
    const p = JSON.parse(localStorage.getItem(k)!);
    const dog = { ...p.pet, carePoints: 90 };
    const cat = { ...dog, species: 'cat', name: 'Mèo' };
    localStorage.setItem(k, JSON.stringify({ ...p, stars: 22, pet: dog, pets: [dog, cat], activePet: 'dog' }));
  });
  await page.reload();
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();

  const avatar = page.locator('svg[data-doing]').first();
  const stored = () => page.evaluate(() => {
    const k = Object.keys(localStorage).find((x) => x.startsWith('kea.progress.v2.'))!;
    const p = JSON.parse(localStorage.getItem(k)!);
    return { stars: p.stars, items: p.petItems };
  });

  await expect(page.getByText(/Kệ đồ còn trống/)).toBeVisible();
  await page.getByRole('button', { name: /^Mua swing/ }).click();
  await expect(avatar).toHaveAttribute('data-item', 'swing');
  expect(await stored()).toEqual({ stars: 10, items: ['swing'] });

  // Mua rồi thì nằm trên kệ, không còn bán nữa; món quá tiền thì không mua được.
  await expect(page.getByRole('button', { name: /^Mua swing/ })).toHaveCount(0);
  await page.getByRole('button', { name: /^Mua slide/ }).click();
  await expect(page.getByText(/Chưa đủ sao/)).toBeVisible();
  expect(await stored()).toEqual({ stars: 10, items: ['swing'] });

  // Diễn xong thì về đứng yên, bấm lại trên kệ thì chơi lại mà không mất sao.
  await expect(avatar).toHaveAttribute('data-doing', 'idle', { timeout: 9000 });
  await page.getByRole('button', { name: /^Chơi với swing/ }).click();
  await expect(avatar).toHaveAttribute('data-item', 'swing');

  // Phòng khác bán đồ khác.
  await page.getByRole('button', { name: /Phòng ngủ/ }).first().click();
  await expect(avatar).toHaveAttribute('data-doing', 'idle');
  await page.getByRole('button', { name: /^Mua teddy bear/ }).click();
  await expect(avatar).toHaveAttribute('data-item', 'teddy');
  expect(await stored()).toEqual({ stars: 2, items: ['swing', 'teddy'] });

  // Bế con mèo sau khi tải lại: vẫn có đủ đồ.
  await page.reload();
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();
  await page.getByTestId('pet-cat').getByRole('button', { name: 'Bế con này' }).click();
  await page.getByRole('button', { name: /^Chơi với swing/ }).click();
  await expect(avatar).toHaveAttribute('data-item', 'swing');
});

test('trang trí nhà: mua, bày, cất, dùng ở phòng khác, xem cả ngôi nhà', async ({ page }) => {
  await enterAsKid(page);
  await page.evaluate(() => {
    const k = Object.keys(localStorage).find((x) => x.startsWith('kea.progress.v2.'))!;
    const p = JSON.parse(localStorage.getItem(k)!);
    const dog = { ...p.pet, carePoints: 90 };
    localStorage.setItem(k, JSON.stringify({ ...p, stars: 25, pet: dog, pets: [dog, { ...dog, species: 'cat', name: 'Mèo' }], activePet: 'dog' }));
  });
  const stars = () => page.evaluate(() => JSON.parse(localStorage.getItem(Object.keys(localStorage).find((x) => x.startsWith('kea.progress.v2.'))!)!).stars);
  await page.reload();
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();

  await page.getByRole('button', { name: /Phòng ngủ/ }).first().click();
  await page.getByRole('button', { name: /Trang trí phòng/ }).click();
  const placed = (room: string, id: string) => page.locator(`svg[data-room="${room}"] [data-decor="${id}"]`);

  // Giường và thảm tròn là quà, bày sẵn mà không mất sao.
  await expect(placed('bedroom', 'bed')).toBeVisible();
  await expect(placed('bedroom', 'rug-round')).toBeVisible();
  expect(await stars()).toBe(25);

  await page.getByRole('button', { name: /^Mua desk/ }).click();
  await expect(placed('bedroom', 'desk')).toBeVisible();
  expect(await stars()).toBe(13);
  await page.getByRole('button', { name: /^Mua bunk bed/ }).click();
  await expect(page.getByText(/Chưa đủ sao/)).toBeVisible();
  expect(await stars()).toBe(13);
  await page.getByRole('button', { name: /^Mua rainbow rug/ }).click();
  await expect(placed('bedroom', 'rug-rainbow')).toBeVisible();
  await expect(placed('bedroom', 'rug-round')).toHaveCount(0);

  // Cất đi rồi bày lại không mất sao.
  await page.getByRole('button', { name: /^Cất bed/ }).click();
  await expect(placed('bedroom', 'bed')).toHaveCount(0);
  await page.getByRole('button', { name: /^Bày bed/ }).click();
  await expect(placed('bedroom', 'bed')).toBeVisible();
  expect(await stars()).toBe(4);

  // Thảm là đồ chung nên sang bếp bày được luôn; giường thì không có ở bếp.
  await page.getByRole('button', { name: /Bếp/ }).first().click();
  await expect(page.getByRole('button', { name: /bed \(/ })).toHaveCount(0);
  await page.getByRole('button', { name: /^Bày round rug/ }).click();
  await expect(placed('kitchen', 'rug-round')).toBeVisible();

  // Tải lại vẫn còn, và xem cả nhà thì thấy đủ năm phòng với đồ đã bày cùng cả đàn.
  await page.reload();
  await page.getByRole('button', { name: /Thú cưng & sticker/ }).click();
  await page.getByRole('button', { name: /Xem cả ngôi nhà/ }).click();
  const house = page.getByTestId('house');
  await expect(house.locator('svg[data-room]')).toHaveCount(5);
  await expect(house.locator('svg[data-doing]')).toHaveCount(2);
  await expect(placed('bedroom', 'bed')).toBeVisible();
  await expect(placed('kitchen', 'rug-round')).toBeVisible();
  await house.getByRole('button', { name: 'Vào Phòng ngủ' }).click();
  await expect(house).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Đi ngủ/ })).toBeVisible();
  await expect(placed('bedroom', 'bed')).toBeVisible();
});
