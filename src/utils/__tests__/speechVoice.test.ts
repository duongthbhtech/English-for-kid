import { describe, expect, it } from 'vitest';
import { calmRate, pickEnglishVoice, splitForSpeech } from '../speechVoice';

const v = (name: string, lang: string) => ({ name, lang, localService: true });

describe('chọn giọng đọc', () => {
  it('ưu tiên Anh – Anh hơn Anh – Mỹ dù giọng Mỹ đứng trước', () => {
    expect(pickEnglishVoice([v('Samantha', 'en-US'), v('Daniel', 'en-GB')])?.name).toBe('Daniel');
  });
  it('tránh giọng robot của máy Apple khi còn giọng thật', () => {
    expect(pickEnglishVoice([v('Eddy (English (UK))', 'en-GB'), v('Daniel', 'en-GB')])?.name).toBe('Daniel');
  });
  it('ưu tiên giọng chất lượng cao', () => {
    expect(pickEnglishVoice([v('Daniel', 'en-GB'), v('Serena (Premium)', 'en-GB')])?.name).toBe('Serena (Premium)');
  });
  it('hiểu mã en_GB của Android', () => {
    expect(pickEnglishVoice([v('US', 'en_US'), v('UK', 'en_GB')])?.name).toBe('UK');
  });
  it('không có Anh – Anh thì lùi về Anh – Mỹ, không có tiếng Anh thì null', () => {
    expect(pickEnglishVoice([v('Linh', 'vi-VN'), v('Karen', 'en-AU'), v('Samantha', 'en-US')])?.name).toBe('Samantha');
    expect(pickEnglishVoice([v('Linh', 'vi-VN')])).toBeNull();
  });
});

describe('tốc độ đọc', () => {
  it('chậm hơn mức cũ nhưng không kéo méo tiếng', () => {
    expect(calmRate(0.8)).toBeCloseTo(0.64);
    expect(calmRate(0.65)).toBeCloseTo(0.55);
    expect(calmRate(0.5)).toBeCloseTo(0.5);
  });
  it('ba mức tốc độ ở bài nghe vẫn khác nhau rõ', () => {
    const [verySlow, slow, normal] = [0.6, 0.8, 1].map((s) => calmRate(0.82 * s));
    expect(slow - verySlow).toBeGreaterThan(0.04);
    expect(normal - slow).toBeGreaterThan(0.04);
  });
});

describe('cắt bài dài', () => {
  it('câu ngắn để nguyên', () => {
    expect(splitForSpeech('butterfly. butterfly')).toEqual(['butterfly. butterfly']);
  });
  it('ngắt ở cuối câu, không mất chữ, không ngắt sau Mr.', () => {
    const text =
      'My teacher is called Mr. Brown. He lives in a small house near the river with his two dogs. Every morning he walks to school, and we always meet him at the gate.';
    const chunks = splitForSpeech(text);
    expect(chunks.join(' ')).toBe(text);
    expect(chunks.length).toBeGreaterThan(1);
    for (const c of chunks) {
      expect(c.length).toBeLessThanOrEqual(110);
      expect(c.endsWith('Mr.')).toBe(false);
    }
    expect(chunks[0].endsWith('dogs.')).toBe(true);
  });
  it('một câu dài không có dấu ngắt vẫn cắt được', () => {
    const chunks = splitForSpeech('word '.repeat(60).trim());
    expect(chunks.every((c) => c.length <= 110)).toBe(true);
    expect(chunks.join(' ').split(' ')).toHaveLength(60);
  });
});
