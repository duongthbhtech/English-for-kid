import { describe, expect, it } from 'vitest';
import { fillRegion, toLines } from '../../utils/lineArt';

const N = 40;
const paint = (at: (x: number, y: number) => [number, number, number]) => {
  const out = new Uint8ClampedArray(N * N * 4);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) out.set([...at(x, y), 255], (y * N + x) * 4);
  return out;
};

describe('biến ảnh thành tranh nét', () => {
  it('ảnh màu: viền đen thành nét, mảng màu và mảng đen lớn thành giấy trắng', () => {
    const lines = toLines(paint((x) => (x === 20 ? [0, 0, 0] : x < 20 ? [200, 80, 160] : [90, 160, 220])), N);
    expect(lines[10 * N + 20]).toBeLessThan(40);
    expect(lines[10 * N + 5]).toBe(255);
    expect(lines[10 * N + 35]).toBe(255);
  });

  it('nét khép kín thì mảng dừng ở nét; chạm trúng nét thì lấy mảng bên cạnh', () => {
    const paper = new Uint8Array(N * N).fill(1);
    for (let y = 0; y < N; y++) paper[y * N + 20] = 0;
    const left = fillRegion(paper, N, 5, 5)!;
    expect(left[5 * N + 19]).toBe(1);
    expect(left[5 * N + 21]).toBe(0);
    expect(fillRegion(paper, N, 20, 5)).not.toBeNull();
    expect(fillRegion(new Uint8Array(N * N), N, 5, 5)).toBeNull();
  });
});
