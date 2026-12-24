import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';
import { interrupted, spoken } from '../test/setup';
import { defaultProgress } from '../hooks/useProgress';
import { gamesForLevel } from '../data/levels';

/**
 * Hồi quy cho lỗi người dùng báo: "chọn đúng khi đang nói mà chuyển tiếp thì bị
 * nói khá nhanh" — câu khen bị vòng mới cắt ngang.
 *
 * PHẢI chạy ở Cấp 3: câu ví dụ ở cấp 1 chỉ 4 từ nên đọc xong trước mốc chờ cứng
 * 1700ms của code cũ, lỗi không lộ ra. Câu ở cấp 3 dài 9-10 từ mới chạm lỗi —
 * cũng chính là cấp mà người dùng đang chơi.
 */
const KID = 'kid-test';

beforeEach(() => {
  localStorage.setItem(
    'kea.accounts.v1',
    JSON.stringify([{ id: KID, name: 'Bi', role: 'kid', avatar: '🦊', createdAt: '2026-01-01T00:00:00.000Z' }]),
  );
  // Cấp 3 đã mở, và chặng 1 của Đảo Động Vật đã xong để Nghe và chọn sẵn sàng.
  localStorage.setItem(
    `kea.progress.v2.${KID}`,
    JSON.stringify({
      ...defaultProgress,
      level: 'level3',
      highestUnlocked: 'level3',
      // Dùng chủ đề chưa soạn lộ trình bài học để selector không bị trùng.
      completedGames: { level3: { food: gamesForLevel('level3').slice(0, 3) } },
    }),
  );
});

describe('không cắt ngang lời nói khi chuyển vòng (Cấp 3)', () => {
  it('trả lời đúng liên tiếp, câu khen không bao giờ bị cắt', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(await screen.findByRole('button', { name: /Bi/ }));
    await screen.findByText(/Chọn hòn đảo nào/i);
    await user.click(screen.getByRole('button', { name: /Quán Kem/i }));
    await user.click(await screen.findByRole('button', { name: /Nghe và chọn — chơi tự do/i }));

    const counter = () => screen.getByText(/^\d+\/\d+$/).textContent;

    const prompts = () => spoken.filter((t) => t.startsWith('Which one?')).length;

    for (let round = 0; round < 3; round++) {
      // Chờ vòng này đọc xong câu hỏi.
      await waitFor(() => expect(prompts()).toBeGreaterThanOrEqual(round + 1), { timeout: 10000 });

      const before = counter();
      const promptsBefore = prompts();

      // Cấp 3 ẩn chữ dưới hình nên không suy ra đáp án được — thử lần lượt.
      // Chọn sai chỉ phát "That is ... Try again!"; phép kiểm bên dưới chỉ xét
      // những câu bắt đầu bằng "Yes!" nên không bị nhiễu.
      const options = Array.from(
        document.querySelectorAll<HTMLButtonElement>('button.min-h-\\[130px\\]'),
      );
      expect(options.length, 'không thấy lựa chọn nào').toBeGreaterThan(1);

      interrupted.length = 0;
      for (const opt of options) {
        if (opt.disabled) continue;
        await user.click(opt);
        if (counter() !== before) break;
        await new Promise((r) => setTimeout(r, 60));
      }

      await waitFor(() => expect(counter()).not.toBe(before), { timeout: 12000 });

      // Phải chờ tới khi vòng MỚI đọc câu hỏi: chính lúc đó speak() gọi cancel()
      // và cắt câu khen. Kiểm tra sớm hơn thì lỗi chưa kịp xảy ra.
      await waitFor(() => expect(prompts()).toBeGreaterThan(promptsBefore), { timeout: 12000 });

      const praiseCut = interrupted.filter((t) => t.startsWith('Yes!'));
      expect(praiseCut, `vòng ${round + 1}: câu khen bị cắt — ${praiseCut.join(' | ')}`).toEqual([]);
    }
  }, 40000);
});
