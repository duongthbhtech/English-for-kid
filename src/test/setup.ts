import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

/**
 * jsdom không có Web Speech API, Web Audio hay canvas — app dùng cả ba.
 * Các bản giả lập dưới đây cho phép render màn hình thật trong test, và còn
 * cho phép kiểm tra "app đã đọc đúng câu đó chưa".
 */

export const spoken: string[] = [];

class FakeUtterance {
  text: string;
  lang = '';
  rate = 1;
  pitch = 1;
  voice: unknown = null;
  onstart: (() => void) | null = null;
  onend: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor(text: string) {
    this.text = text;
  }
}

const synth = {
  speak(u: FakeUtterance) {
    spoken.push(u.text);
    u.onstart?.();
    // Đọc xong ngay để chuỗi hội thoại/câu hỏi chạy tiếp trong test.
    queueMicrotask(() => u.onend?.());
  },
  cancel: vi.fn(),
  getVoices: () => [],
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
};

vi.stubGlobal('speechSynthesis', synth);
vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);

class FakeAudioContext {
  state = 'running';
  currentTime = 0;
  destination = {};
  resume = vi.fn();
  createOscillator() {
    return {
      type: 'sine',
      frequency: { setValueAtTime: vi.fn() },
      connect: () => ({ connect: vi.fn() }),
      start: vi.fn(),
      stop: vi.fn(),
    };
  }
  createGain() {
    return {
      gain: { setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() },
      connect: () => ({ connect: vi.fn() }),
    };
  }
}
vi.stubGlobal('AudioContext', FakeAudioContext);

vi.mock('canvas-confetti', () => ({ default: vi.fn() }));

window.scrollTo = vi.fn();
window.HTMLElement.prototype.scrollIntoView = vi.fn();

afterEach(() => {
  cleanup();
  spoken.length = 0;
  localStorage.clear();
});
