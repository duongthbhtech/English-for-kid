import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useSpeech } from '../useSpeech';
import { interrupted, spoken } from '../../test/setup';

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
  });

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
