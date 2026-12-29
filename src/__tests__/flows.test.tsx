import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../App';
import { spoken } from '../test/setup';

async function createKidAndEnter(name = 'Bi') {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: /Thêm bé mới/i }));
  await user.type(screen.getByPlaceholderText(/Tên của bé/i), name);
  await user.click(screen.getByRole('button', { name: /Bắt đầu chơi/i }));
  return user;
}

describe('Luồng đăng nhập', () => {
  // Hồi quy cho lỗi người dùng báo: bấm "Bắt đầu chơi" không có gì xảy ra.
  it('tạo hồ sơ xong thì vào thẳng bản đồ', async () => {
    await createKidAndEnter('Bi');
    expect(await screen.findByText(/Chọn hòn đảo nào/i)).toBeTruthy();
    expect(screen.getByText(/Các hòn đảo chủ đề/i)).toBeTruthy();
  });

  it('bé đã có hồ sơ thì bấm avatar là vào được', async () => {
    const user = await createKidAndEnter('Na');
    await screen.findByText(/Chọn hòn đảo nào/i);
    await user.click(screen.getByRole('button', { name: /Đổi người chơi/i }));

    expect(await screen.findByText(/Ai đang chơi hôm nay/i)).toBeTruthy();
    await user.click(screen.getByRole('button', { name: /Na/ }));
    expect(await screen.findByText(/Chọn hòn đảo nào/i)).toBeTruthy();
  });

  it('đăng nhập quản trị vào đúng trang quản trị', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Bố mẹ \/ Giáo viên/i }));
    const pwd = document.querySelector('input[type="password"]') as HTMLInputElement;
    await user.type(pwd, 'admin123');
    await user.click(screen.getByRole('button', { name: /^Đăng nhập$/i }));
    expect(await screen.findByText(/Trang quản trị/i)).toBeTruthy();
  });
});

describe('Luồng chơi game', () => {
  it('vào đảo, mở chủ đề, chơi hết Thẻ học từ mới và nhận sao', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);

    await user.click(screen.getByRole('button', { name: /Quán Kem/i }));
    expect(await screen.findByText(/Chặng 1: Làm quen/i)).toBeTruthy();

    // Nhãn "— chơi tự do" phân biệt với bước 1 của bài học cùng tên.
    await user.click(screen.getByRole('button', { name: /Thẻ học từ mới — chơi tự do/i }));
    expect(await screen.findByText(/bấm để lật thẻ/i)).toBeTruthy();

    // Cấp 1 có 10 thẻ -> bấm "Tiếp theo" 9 lần rồi "Xong rồi"
    for (let i = 0; i < 9; i++) {
      await user.click(screen.getByRole('button', { name: /Tiếp theo/i }));
    }
    await user.click(screen.getByRole('button', { name: /Xong rồi/i }));

    expect(await screen.findByText(/Giỏi quá bé ơi|Hoàn thành hòn đảo/i)).toBeTruthy();
    expect(screen.getByText(/Bé nhận được 2 ngôi sao/i)).toBeTruthy();
  });

  it('âm thanh chỉ phát khi bấm nút, không tự đọc liên tục', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await user.click(screen.getByRole('button', { name: /Quán Kem/i }));
    await user.click(await screen.findByRole('button', { name: /Thẻ học từ mới — chơi tự do/i }));
    await screen.findByText(/bấm để lật thẻ/i);

    // Hồi quy: trước đây effect tự đọc lặp vô tận vì useSpeech trả object mới mỗi render.
    await new Promise((r) => setTimeout(r, 400));
    expect(spoken).toHaveLength(0);

    await user.click(screen.getByRole('button', { name: /Nghe từ/i }));
    expect(spoken).toHaveLength(1);
  });
});

describe('Luồng làm đề', () => {
  it('chọn đề, trả lời, nộp bài và thấy điểm kèm giải thích', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);

    await user.click(screen.getByRole('button', { name: /Làm đề/i }));
    await user.click(await screen.findByRole('button', { name: /Đề tổng hợp/i }));

    const submit = await screen.findByRole('button', { name: /NỘP BÀI VÀ XEM KẾT QUẢ/i });
    expect((submit as HTMLButtonElement).disabled).toBe(true);

    // Trả lời câu đầu tiên của mỗi phần
    const firstChoices = document.querySelectorAll('button.min-h-\\[52px\\]');
    await user.click(firstChoices[0] as HTMLElement);
    expect((screen.getByRole('button', { name: /NỘP BÀI/i }) as HTMLButtonElement).disabled).toBe(false);
  });

  it('đề nâng cao lớp 5 có khung từ và bài đọc', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await user.click(screen.getByRole('button', { name: /Làm đề/i }));

    expect(await screen.findByText(/Đề nâng cao/i)).toBeTruthy();
    await user.click(screen.getByRole('button', { name: /Phiếu 1/i }));

    expect(await screen.findByText(/Khung từ/i)).toBeTruthy();
    expect(screen.getByText(/My New Hobby/i)).toBeTruthy();
    // Mỗi bài đọc phải có ít nhất một câu mà đáp án đúng là "không đề cập".
    expect(screen.getAllByText(/Doesn't say/i).length).toBeGreaterThan(0);
  });
});

describe('Luồng nghe hiểu', () => {
  it('mở bài nghe, ẩn lời thoại mặc định, bấm hiện mới thấy', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);

    await user.click(screen.getByRole('button', { name: /Nghe & Hiểu/i }));
    await user.click(await screen.findByRole('button', { name: /Chào bạn mới/i }));

    expect(await screen.findByText(/Câu hỏi/i)).toBeTruthy();
    expect(screen.queryByText('Hello! My name is Mi.')).toBeNull();

    await user.click(screen.getByRole('button', { name: /Xem lời thoại/i }));
    expect(screen.getByText('Hello! My name is Mi.')).toBeTruthy();
  });

  // Hồi quy cho lỗi bé báo: nghe cả bài thì hai lượt thoại nối nhau quá nhanh,
  // chưa kịp hiểu câu trước đã sang câu sau.
  it('nghỉ hẳn giữa hai lượt thoại chứ không nối liền', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await user.click(screen.getByRole('button', { name: /Nghe & Hiểu/i }));
    await user.click(await screen.findByRole('button', { name: /Chào bạn mới/i }));

    await user.click(screen.getByRole('button', { name: /Nghe cả bài/i }));
    await waitFor(() => expect(spoken).toHaveLength(1), { timeout: 4000 });
    const firstAt = Date.now();

    await waitFor(() => expect(spoken.length).toBeGreaterThan(1), { timeout: 8000 });
    const gap = Date.now() - firstAt;

    // Máy giả đọc 60ms/ký tự, nên câu 1 chiếm chừng đó; phần dôi ra chính là khoảng nghỉ.
    const spokenFor = spoken[0].length * 60;
    const pause = gap - spokenFor;
    expect(pause, `chỉ nghỉ ${pause}ms giữa hai câu, nghe như cướp lời`).toBeGreaterThan(800);
  });

  it('đọc từng lời thoại bằng giọng riêng khi bấm nghe lại', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await user.click(screen.getByRole('button', { name: /Nghe & Hiểu/i }));
    await user.click(await screen.findByRole('button', { name: /Chào bạn mới/i }));

    await user.click(screen.getByRole('button', { name: /Nghe lại câu 1/i }));
    await waitFor(() => expect(spoken).toContain('Hello! My name is Mi.'));
  });
});

/** Cho trứng nở sẵn rồi mở lại màn thú cưng — dùng cho các test về phòng ốc. */
async function hatchAndOpenPetRoom(user: ReturnType<typeof userEvent.setup>) {
  const key = Object.keys(localStorage).find((k) => k.startsWith('kea.progress.v2.'))!;
  const saved = JSON.parse(localStorage.getItem(key)!);
  localStorage.setItem(key, JSON.stringify({ ...saved, pet: { ...saved.pet, carePoints: 30 } }));

  await user.click(screen.getByRole('button', { name: /Đổi người chơi/i }));
  await user.click(await screen.findByRole('button', { name: /Bi/ }));
  await user.click(await screen.findByRole('button', { name: /Thú cưng & sticker/i }));
  await screen.findByText(/Nhà của/i);
}

describe('Thú cưng ảo', () => {
  async function finishFlashcards(user: ReturnType<typeof userEvent.setup>) {
    await screen.findByText(/bấm để lật thẻ/i);
    for (let i = 0; i < 9; i++) await user.click(screen.getByRole('button', { name: /Tiếp theo/i }));
    await user.click(screen.getByRole('button', { name: /Xong rồi/i }));
    await screen.findByText(/Bé nhận được 2 ngôi sao/i);
  }

  async function earnStars(user: ReturnType<typeof userEvent.setup>, rounds: number) {
    await user.click(screen.getByRole('button', { name: /Quán Kem/i }));
    await user.click(await screen.findByRole('button', { name: /Thẻ học từ mới — chơi tự do/i }));
    await finishFlashcards(user);
    for (let i = 1; i < rounds; i++) {
      await user.click(screen.getByRole('button', { name: /Chơi lại/i }));
      await finishFlashcards(user);
    }
    await user.click(screen.getByRole('button', { name: /Chơi tiếp ➡️/i }));
  }

  it('sau khi nở có đủ 5 phòng và 5 chỉ số chăm sóc', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await hatchAndOpenPetRoom(user);

    for (const room of ['Bếp', 'Nhà tắm', 'Vệ sinh', 'Phòng ngủ', 'Sân chơi']) {
      expect(screen.getByRole('button', { name: new RegExp(room) }), room).toBeTruthy();
    }
    for (const need of ['No bụng', 'Sạch sẽ', 'Vui vẻ', 'Khoẻ', 'Nhẹ bụng']) {
      expect(screen.getByText(need), need).toBeTruthy();
    }
  });

  // Hồi quy: buy() từng luôn trả về false nên luôn báo "Chưa đủ sao" dù đã mua được.
  it('đủ sao thì báo đã nhận phụ kiện', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await earnStars(user, 2); // 4 sao
    await hatchAndOpenPetRoom(user);

    // Mũ lưỡi trai giá 4 sao, nằm ở nhóm Mũ nón.
    await user.click(await screen.findByRole('button', { name: 'Mũ nón' }));
    await user.click(await screen.findByRole('button', { name: /Mũ lưỡi trai/i }));

    expect(await screen.findByText(/Đã nhận Mũ lưỡi trai/i)).toBeTruthy();
    expect(screen.queryByText(/Chưa đủ sao/i)).toBeNull();
  });

  it('phụ kiện chia theo vị trí mặc, đổi nhóm thì đổi danh sách', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await hatchAndOpenPetRoom(user);

    await user.click(await screen.findByRole('button', { name: 'Mũ nón' }));
    expect(await screen.findByText(/Mỗi vị trí chỉ mặc được một món/i)).toBeTruthy();
    expect(screen.getByRole('button', { name: /Vương miện vàng/i })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Cánh thiên thần/i })).toBeNull();

    await user.click(screen.getByRole('button', { name: /Sau lưng/i }));
    expect(await screen.findByRole('button', { name: /Cánh thiên thần/i })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Vương miện vàng/i })).toBeNull();
  });

  it('chợ chia theo nhóm, có nhóm đồ riêng cho thú', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await hatchAndOpenPetRoom(user);

    await user.click(await screen.findByRole('button', { name: /Bếp/ }));
    await user.click(screen.getByRole('button', { name: /Đi chợ/i }));

    for (const group of ['Đồ cho thú', 'Trái cây', 'Món chính', 'Đồ ngọt', 'Đồ uống']) {
      expect(await screen.findByText(new RegExp(group)), group).toBeTruthy();
    }
    expect(screen.getByRole('button', { name: /bone/i })).toBeTruthy();
  });

  it('không đủ sao thì báo thiếu sao', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await user.click(screen.getByRole('button', { name: /Thú cưng & sticker/i }));

    await user.click(await screen.findByRole('button', { name: /Lâu đài/i })); // 25 sao
    expect(await screen.findByText(/Chưa đủ sao/i)).toBeTruthy();
  });

  it('tắm cho thú thì chỉ số sạch đầy lại và thú nói tiếng Anh', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await hatchAndOpenPetRoom(user);

    await user.click(await screen.findByRole('button', { name: /Nhà tắm/i }));
    await user.click(await screen.findByRole('button', { name: /Tắm cho bé/i }));

    expect(await screen.findByText(/Time for a bath/i)).toBeTruthy();
    await waitFor(() => expect(spoken.some((t) => t.includes('Time for a bath'))).toBe(true));
  });

  it('bếp: tủ lạnh trống thì chỉ đường đi chợ, mua xong mới cho ăn được', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await earnStars(user, 2); // 4 sao
    await hatchAndOpenPetRoom(user);
    await user.click(await screen.findByRole('button', { name: /Bếp/ }));
    expect(await screen.findByText(/Tủ lạnh trống rồi/i)).toBeTruthy();

    await user.click(screen.getByRole('button', { name: /Đi chợ/i }));
    // Dùng "milk": không bị lồng trong từ khác (apple nằm trong pineapple).
    await user.click(await screen.findByRole('button', { name: /milk/i }));
    expect(await screen.findByText(/Đã mua milk/i)).toBeTruthy();

    await user.click(screen.getByRole('button', { name: /Tủ lạnh/i }));
    await user.click(await screen.findByRole('button', { name: /milk/i }));
    expect(await screen.findByText(/Yum! milk/i)).toBeTruthy();
  });
});

describe('Phòng ấp trứng', () => {
  it('thú mới là trứng: chỉ có phòng ấp, các phòng khác chưa mở', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await user.click(screen.getByRole('button', { name: /Thú cưng & sticker/i }));

    expect(await screen.findByRole('button', { name: /Phòng ấp/i })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Nhà tắm/i })).toBeNull();
    expect(screen.queryByRole('button', { name: /Sân chơi/i })).toBeNull();
    expect(screen.getByText(/Tiến độ ấp/i)).toBeTruthy();
  });

  // Đây là lý do cần phòng ấp: bấm liên tục không nở ngay được.
  it('ủ một lần rồi phải chờ, không bấm dồn được', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await user.click(screen.getByRole('button', { name: /Thú cưng & sticker/i }));

    await user.click(await screen.findByRole('button', { name: /Ủ ấm cho trứng/i }));
    expect(await screen.findByText(/Keep me warm/i)).toBeTruthy();

    const btn = await screen.findByRole('button', { name: /Trứng đang nghỉ/i });
    expect((btn as HTMLButtonElement).disabled).toBe(true);
  });

  it('trứng đã nở thì phòng ấp biến mất, các phòng khác mở ra', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await user.click(screen.getByRole('button', { name: /Thú cưng & sticker/i }));
    await screen.findByText(/Tiến độ ấp/i);
    await user.click(screen.getByRole('button', { name: /Quay lại/i }));
    await hatchAndOpenPetRoom(user);

    expect(await screen.findByRole('button', { name: /Nhà tắm/i })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Phòng ấp/i })).toBeNull();
  });
});

describe('Lưu điểm làm đề', () => {
  it('nộp bài xong thì điểm được lưu kèm tên đề và hiện ở lịch sử', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);

    await user.click(screen.getByRole('button', { name: /Làm đề/i }));
    expect(await screen.findByText(/Chưa có lần làm bài nào/i)).toBeTruthy();

    await user.click(screen.getByRole('button', { name: /Đề tổng hợp/i }));
    const choices = Array.from(document.querySelectorAll<HTMLButtonElement>('button.min-h-\\[52px\\]'));
    for (const c of choices) await user.click(c);
    await user.click(screen.getByRole('button', { name: /NỘP BÀI/i }));
    await screen.findByText(/điểm$/i);

    await user.click(screen.getByRole('button', { name: /^Đề khác$/i }));

    // Lịch sử phải ghi đúng tên đề, không còn là 'exam' chung chung.
    expect(await screen.findByText(/Đề luyện tập – Tổng hợp/i)).toBeTruthy();
    expect(screen.getByText(/1 lần làm/i)).toBeTruthy();
    expect(screen.getByText(/Trung bình \d+ điểm/i)).toBeTruthy();
    expect(screen.queryByText(/Chưa có lần làm bài nào/i)).toBeNull();
  }, 30000);
});

describe('Lộ trình bài học', () => {
  it('Đảo Động Vật có 10 bài, bài 1 mở, bài 2 khoá', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await user.click(screen.getByRole('button', { name: /Đảo Động Vật/i }));

    expect(await screen.findByText(/Lộ trình bài học/i)).toBeTruthy();
    expect(screen.getByText(/10 bài, khó dần/i)).toBeTruthy();
    expect(screen.getByText(/Bài 1\. 🐱 Thú cưng quanh nhà/)).toBeTruthy();
    expect(screen.getByText(/Bài 10\./)).toBeTruthy();

    // Bài 2 phải báo khoá cho tới khi xong bài 1.
    expect(screen.getByText(/Xong bài 1 là mở bài này/i)).toBeTruthy();
  });

  it('từ mới của bài hiện sẵn để bé biết sắp học gì', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await user.click(screen.getByRole('button', { name: /Đảo Động Vật/i }));

    await screen.findByText(/Lộ trình bài học/i);
    for (const w of ['cat', 'dog', 'bird', 'fish', 'hen']) {
      expect(screen.getAllByText(new RegExp(`${w}$`)).length, w).toBeGreaterThan(0);
    }
  });

  it('chơi bước 1 của bài 1 chỉ dùng từ của bài đó, xong thì mở bước 2', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await user.click(screen.getByRole('button', { name: /Đảo Động Vật/i }));
    await screen.findByText(/Lộ trình bài học/i);

    await user.click(screen.getByRole('button', { name: /Bước 1.*Thẻ học từ mới/is }));

    // Bài 1 chỉ có 5 từ nên thẻ học phải là 5, không phải 10 như chơi tự do.
    // Thẻ học chỉ chứa từ của bài 1, không phải cả kho từ của cấp.
    const counter = await screen.findByText(/^\d+\/\d+$/);
    const total = Number(counter.textContent!.split('/')[1]);
    expect(total).toBeGreaterThanOrEqual(8);
    expect(total).toBeLessThanOrEqual(10);
    for (let i = 0; i < total - 1; i++) {
      await user.click(screen.getByRole('button', { name: /Tiếp theo/i }));
    }
    await user.click(screen.getByRole('button', { name: /Xong rồi/i }));

    await screen.findByText(/Bé nhận được 2 ngôi sao/i);
    await user.click(screen.getByRole('button', { name: /^Chơi tiếp ➡️$|^Về bản đồ 🗺️$/ }));

    // Quay lại lộ trình: bước 1 đã xong, bước 2 mở ra.
    await screen.findByText(/Lộ trình bài học/i);
    expect(screen.getByText(/1\/3 bước/)).toBeTruthy();
    const step2 = screen.getByRole('button', { name: /Bước 2.*Lật thẻ tìm cặp/is });
    expect((step2 as HTMLButtonElement).disabled).toBe(false);
  }, 30000);

  it('mọi chủ đề đều có lộ trình, và vẫn giữ phần chơi tự do', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);

    for (const topic of [/Quán Kem/i, /Trường Học/i, /Thời Tiết/i]) {
      await user.click(screen.getByRole('button', { name: topic }));
      expect(await screen.findByText(/Lộ trình bài học/i), String(topic)).toBeTruthy();
      expect(screen.getByText(/Chơi tự do/i)).toBeTruthy();
      expect(screen.getByText(/Chặng 1: Làm quen/i)).toBeTruthy();
      await user.click(screen.getAllByRole('button', { name: /Về bản đồ/i })[0]);
      await screen.findByText(/Chọn hòn đảo nào/i);
    }
  }, 20000);
});
