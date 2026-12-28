import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useSpeech } from '../useSpeech';
import { interrupted, spoken, uttered } from '../../test/setup';

describe('speakThen', () => {
  // Hồi quy: trước đây game nói câu khen rồi chờ cứng 1700ms mới sang vòng mới.
  // Câu khen ở cấp 3 dài hơn thế nên bị cancel() cắt ngang, nghe rất gấp.
  it('chỉ gọi done SAU khi đọc xong, không cắt ngang câu', async () => {
    const { result } = renderHook(() => useSpeech(false));
    const long = 'Yes! crocodile. The crocodile hides in the river with only its eyes above water.';

    let doneAt: 'chưa' | 'rồi' = 'chưa';
    act(() => {
      result.current.speakThen(long, () => { doneAt = 'rồi'; }, { pauseMs: 10 });
    });

    expect(doneAt).toBe('chưa'); // chưa được gọi ngay
    // Giọng giả chạy 60ms/ký tự (xấp xỉ tốc độ thật), câu này ~80 ký tự nên cần ~5s.
    await waitFor(() => expect(doneAt).toBe('rồi'), { timeout: 10000 });
    expect(spoken).toContain(long);
    expect(interrupted, 'câu khen bị cắt ngang').toEqual([]);
    // Giọng giả mất ~4,8s cho câu này, sát mức hết giờ mặc định 5s của vitest nên
    // chạy cả bộ test cùng lúc là thỉnh thoảng đỏ oan. Nới riêng cho test này.
  }, 15000);

  it('gọi done đúng một lần', async () => {
    const { result } = renderHook(() => useSpeech(false));
    let calls = 0;
    act(() => {
      result.current.speakThen('Short one.', () => { calls++; }, { pauseMs: 5 });
    });
    await waitFor(() => expect(calls).toBe(1), { timeout: 10000 });
    await new Promise((r) => setTimeout(r, 200));
    expect(calls).toBe(1);
  });

  it('vẫn gọi done khi tắt tiếng, để game không đứng im', async () => {
    const { result } = renderHook(() => useSpeech(true));
    let done = false;
    act(() => {
      result.current.speakThen('Muted praise.', () => { done = true; }, { pauseMs: 5 });
    });
    await waitFor(() => expect(done).toBe(true), { timeout: 10000 });
    expect(spoken).toEqual([]); // tắt tiếng thì không đọc gì
  });
});

describe('phát âm trên thiết bị thật', () => {
  /**
   * iOS/Safari chỉ mở đường âm thanh nếu lượt speak() ĐẦU TIÊN của tab nằm
   * trong một thao tác chạm thật. App có nhiều chỗ nói từ trong setTimeout
   * (nhân vật chào ở game giao tiếp), nên nếu không mở khoá sẵn thì trên iPad
   * những câu đó im hoàn toàn — mà máy không báo lỗi gì.
   */
  it('mở khoá âm thanh bằng một câu câm ngay lần chạm đầu tiên', async () => {
    renderHook(() => useSpeech(false));
    expect(uttered).toHaveLength(0);

    act(() => {
      window.dispatchEvent(new Event('pointerdown'));
    });

    expect(uttered).toHaveLength(1);
    expect(uttered[0].volume, 'câu mở khoá phải câm, bé không được nghe thấy').toBe(0);
    expect(spoken, 'câu mở khoá không được tính là có đọc').toEqual([]);
  });

  /**
   * Safari tự ngắt giọng ở khoảng giây thứ 15. Bài nghe dài hơn thế nhiều, nên
   * không có nhịp resume() thì bé nghe được nửa bài rồi im bặt.
   */
  it('gọi resume() đều đặn trong lúc đang đọc câu dài', async () => {
    vi.useFakeTimers();
    try {
      const { result } = renderHook(() => useSpeech(false));
      const resume = window.speechSynthesis.resume as unknown as ReturnType<typeof vi.fn>;
      resume.mockClear();

      act(() => {
        // Giọng giả chạy 60ms/ký tự, nên câu này "đọc" mất hơn 12 giây —
        // đúng khoảng mà Safari hay tự ngắt, và dài hơn một bài nghe thật.
        result.current.speak(
          'Good morning everyone and welcome back to our little podcast about animals, where today we are going to talk about the blue whale, the largest animal that has ever lived on this planet of ours.',
        );
      });
      expect(resume).not.toHaveBeenCalled();

      act(() => {
        vi.advanceTimersByTime(7100);
      });
      expect(resume, 'thiếu nhịp giữ giọng, Safari sẽ cắt ngang').toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('bài đọc dài', () => {
  const passage =
    'Tom lives in a small town by the sea. He goes to school by bike every day. After school he often plays football with his friends. In the evening he helps his mother cook dinner.';

  it('đọc hết từng đoạn rồi mới báo xong, đúng một lần', () => {
    vi.useFakeTimers();
    try {
      const { result } = renderHook(() => useSpeech(false));
      const onEnd = vi.fn();
      act(() => result.current.speak(passage, { onEnd }));
      expect(spoken).toHaveLength(1);
      expect(onEnd).not.toHaveBeenCalled();
      act(() => { vi.advanceTimersByTime(30000); });
      expect(spoken.length).toBeGreaterThan(1);
      expect(spoken.join(' ')).toBe(passage);
      expect(onEnd).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it('bấm dừng thì không đọc tiếp đoạn sau', () => {
    vi.useFakeTimers();
    try {
      const { result } = renderHook(() => useSpeech(false));
      act(() => result.current.speak(passage));
      act(() => result.current.stopSpeaking());
      act(() => { vi.advanceTimersByTime(30000); });
      expect(spoken).toHaveLength(1);
    } finally {
      vi.useRealTimers();
    }
  });
});
