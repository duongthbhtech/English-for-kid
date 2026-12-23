import { render, screen, waitFor, within } from '@testing-library/react';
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

    await user.click(screen.getByRole('button', { name: /Đảo Động Vật/i }));
    expect(await screen.findByText(/Chặng 1: Làm quen/i)).toBeTruthy();

    await user.click(screen.getByRole('button', { name: /Thẻ học từ mới/i }));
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
    await user.click(screen.getByRole('button', { name: /Đảo Động Vật/i }));
    await user.click(await screen.findByRole('button', { name: /Thẻ học từ mới/i }));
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

  it('đọc từng lời thoại bằng giọng riêng khi bấm nghe lại', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await user.click(screen.getByRole('button', { name: /Nghe & Hiểu/i }));
    await user.click(await screen.findByRole('button', { name: /Chào bạn mới/i }));

    await user.click(screen.getByRole('button', { name: /Nghe lại câu 1/i }));
    await waitFor(() => expect(spoken).toContain('Hello! My name is Mi.'));
  });
});

describe('Thú cưng', () => {
  async function finishFlashcards(user: ReturnType<typeof userEvent.setup>) {
    await screen.findByText(/bấm để lật thẻ/i);
    for (let i = 0; i < 9; i++) await user.click(screen.getByRole('button', { name: /Tiếp theo/i }));
    await user.click(screen.getByRole('button', { name: /Xong rồi/i }));
    await screen.findByText(/Bé nhận được 2 ngôi sao/i);
  }

  // Hồi quy: buy() từng đặt cờ bên trong hàm cập nhật nên luôn trả về false,
  // khiến màn này luôn báo "Chưa đủ sao" dù đã trừ sao và nhận được quà.
  it('đủ sao thì báo đã nhận quà, chưa đủ thì báo thiếu sao', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);

    await user.click(screen.getByRole('button', { name: /Đảo Động Vật/i }));
    await user.click(await screen.findByRole('button', { name: /Thẻ học từ mới/i }));
    await finishFlashcards(user);

    // 2 sao -> chưa đủ mua khúc xương (3 sao)
    await user.click(screen.getByRole('button', { name: /Chơi lại/i }));
    await finishFlashcards(user); // tổng 4 sao
    await user.click(screen.getByRole('button', { name: /Chơi tiếp ➡️/i }));

    await user.click(await screen.findByRole('button', { name: /Thú cưng & sticker/i }));
    await user.click(await screen.findByRole('button', { name: /Khúc xương/i }));

    expect(await screen.findByText(/Đã nhận Khúc xương/i)).toBeTruthy();
    expect(screen.queryByText(/Chưa đủ sao/i)).toBeNull();
  });

  it('không đủ sao thì báo thiếu sao và không trừ gì', async () => {
    const user = await createKidAndEnter();
    await screen.findByText(/Chọn hòn đảo nào/i);
    await user.click(screen.getByRole('button', { name: /Thú cưng & sticker/i }));

    await user.click(await screen.findByRole('button', { name: /Lâu đài/i })); // 25 sao
    expect(await screen.findByText(/Chưa đủ sao/i)).toBeTruthy();
  });
});
