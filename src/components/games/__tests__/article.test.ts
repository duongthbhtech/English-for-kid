import { describe, expect, it } from 'vitest';
import { article } from '../types';

describe('mạo từ a / an', () => {
  it('dùng "an" trước nguyên âm', () => {
    for (const w of ['ant', 'apple', 'egg', 'octopus', 'umbrella', 'elephant'])
      expect(article(w), w).toBe('an');
  });

  it('dùng "a" trước phụ âm', () => {
    for (const w of ['cat', 'dog', 'pig', 'book', 'zebra']) expect(article(w), w).toBe('a');
  });

  it('theo ÂM chứ không theo chữ cái', () => {
    expect(article('university')).toBe('a');
    expect(article('uniform')).toBe('a');
    expect(article('hour')).toBe('an');
    expect(article('honest')).toBe('an');
  });

  it('bỏ qua hoa/thường và khoảng trắng', () => {
    expect(article('  Ant ')).toBe('an');
    expect(article('Dog')).toBe('a');
  });
});
