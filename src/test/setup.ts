import { afterEach, vi } from 'vitest';
import { cleanup, configure } from '@testing-library/react';

// Màn hình tải lười: máy bận thì lần mở đầu có thể quá 1 giây mặc định.
configure({ asyncUtilTimeout: 4000 });

/**
 * jsdom không có Web Speech API, Web Audio hay canvas — app dùng cả ba.
 * Các bản giả lập dưới đây cho phép render màn hình thật trong test, và còn
 * cho phép kiểm tra "app đã đọc đúng câu đó chưa".
 */

/** Những câu bé THỰC SỰ nghe thấy. */
export const spoken: string[] = [];
/**
 * Mọi utterance gửi xuống trình duyệt, kể cả câu câm.
 *
 * App phát một câu rỗng volume 0 ở lần chạm đầu tiên để mở khoá âm thanh trên
 * iOS. Câu đó không ra tiếng nên không nằm trong `spoken`, nếu không mọi test
 * kiểu "không được tự đọc" sẽ hỏng oan.
 */
export const uttered: Array<{ text: string; volume: number }> = [];
/** Những câu bị cancel() cắt ngang khi chưa đọc xong. */
export const interrupted: string[] = [];

class FakeUtterance {
  text: string;
  lang = '';
  rate = 1;
  pitch = 1;
  volume = 1;
  voice: unknown = null;
  onstart: (() => void) | null = null;
  onend: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor(text: string) {
    this.text = text;
  }
}

let current: FakeUtterance | null = null;
let finished = true;

const synth = {
  speak(u: FakeUtterance) {
    uttered.push({ text: u.text, volume: u.volume });
    const audible = u.volume > 0 && u.text.trim() !== '';
    if (audible) spoken.push(u.text);
    current = u;
    finished = false;
    u.onstart?.();
    // Mô phỏng thời gian đọc. Hệ số 25ms/ký tự là bản thu nhỏ của tốc độ thật
    // ở rate 0.8 (~70-90ms/ký tự). Giữ đúng tính chất quan trọng nhất:
    // câu khen dài (~80 ký tự -> 2s) LÂU HƠN mốc chờ cứng 1700ms mà code cũ dùng,
    // nhờ vậy test tái hiện được đúng lỗi "bị cắt ngang".
    setTimeout(() => {
      if (current === u) {
        finished = true;
        u.onend?.();
      }
    }, Math.max(60, u.text.length * 60));
  },
  cancel() {
    // Đây chính là chỗ bug cũ xảy ra: câu đang đọc bị cắt giữa chừng.
    if (current && !finished) interrupted.push(current.text);
    current = null;
    finished = true;
  },
  getVoices: () => [],
  get speaking() {
    return current !== null && !finished;
  },
  paused: false,
  pause: vi.fn(),
  // App gọi resume() theo nhịp để chống lỗi Safari tự ngắt giọng ở giây thứ 15.
  resume: vi.fn(),
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
};

vi.stubGlobal('speechSynthesis', synth);
vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);

/** jsdom không phát được âm thanh. Bản giả "phát" xong ngay khi test gọi finish(). */
export class FakeAudio {
  static last: FakeAudio | null = null;
  static played: string[] = [];
  src = '';
  playbackRate = 1;
  paused = true;
  onended: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor() {
    FakeAudio.last = this;
  }
  play() {
    this.paused = false;
    if (!this.src.startsWith('data:')) FakeAudio.played.push(this.src);
    return Promise.resolve();
  }
  pause() {
    this.paused = true;
  }
  finish() {
    this.paused = true;
    this.onended?.();
  }
}
vi.stubGlobal('Audio', FakeAudio);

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
  uttered.length = 0;
  interrupted.length = 0;
  localStorage.clear();
});
