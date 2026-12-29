import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FakeAudio, spoken } from '../../test/setup';

const yes = 'Yes! cat.';

/** Nạp lại module để mỗi test có danh sách bản thu riêng. */
async function setup(sentences: string[]) {
  vi.resetModules();
  const clips = await import('../../utils/voiceClips');
  const ids = sentences.map((s) => clips.clipId(s, 'narrator'));
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => ids })));
  const { useSpeech } = await import('../useSpeech');
  const hook = renderHook(() => useSpeech(false));
  await act(async () => {
    await clips.loadVoiceIndex();
  });
  return { ...hook, urls: ids.map(clips.clipUrl), clips };
}

describe('giọng thu sẵn', () => {
  beforeEach(() => {
    FakeAudio.played = [];
  });

  it('phát lần lượt từng bản thu, xong hết mới báo xong, không dùng giọng máy', async () => {
    const { result, urls } = await setup(['Yes!', 'cat.']);
    const onEnd = vi.fn();
    act(() => result.current.speak(yes, { onEnd }));
    expect(FakeAudio.played).toEqual([urls[0]]);
    act(() => FakeAudio.last!.finish());
    expect(FakeAudio.played).toEqual(urls);
    expect(onEnd).not.toHaveBeenCalled();
    act(() => FakeAudio.last!.finish());
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(spoken).toEqual([]);
  });

  it('thiếu một câu thì cả lượt dùng giọng máy, không trộn hai giọng', async () => {
    const { result } = await setup(['Yes!']);
    act(() => result.current.speak(yes));
    expect(FakeAudio.played).toEqual([]);
    expect(spoken).toEqual([yes]);
  });

  it('file lỗi (mất mạng) thì đọc bằng giọng máy', async () => {
    const { result } = await setup(['Yes!', 'cat.']);
    act(() => result.current.speak(yes));
    act(() => FakeAudio.last!.onerror?.());
    expect(spoken).toEqual([yes]);
  });

  it('bấm dừng thì không phát câu kế', async () => {
    const { result, urls } = await setup(['Yes!', 'cat.']);
    act(() => result.current.speak(yes));
    act(() => result.current.stopSpeaking());
    act(() => FakeAudio.last!.finish());
    expect(FakeAudio.played).toEqual([urls[0]]);
  });

  it('cùng một câu, khác hoa thường hay dấu chấm thì dùng chung bản thu; câu hỏi thì riêng', async () => {
    const { clips } = await setup([]);
    expect(clips.clipId('Cat', 'narrator')).toBe(clips.clipId('cat.', 'narrator'));
    expect(clips.clipId('Cat?', 'narrator')).not.toBe(clips.clipId('cat', 'narrator'));
    expect(clips.splitSentences('Hi, Mr. Hai! It is 5 p.m. now.\n(26) ______ is here.')).toEqual([
      'Hi, Mr. Hai!', 'It is 5 p.m. now.', 'blank is here.',
    ]);
  });
});
