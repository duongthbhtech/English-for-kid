import { describe, expect, it } from 'vitest';
import { freshProgress } from '../../hooks/useProgress';
import { mergeProgress } from '../../utils/mergeProgress';
import { colorTasks, coloringPictures, paintOf, pieceKeys } from '../coloring';

describe('tranh tô màu', () => {
  it.each(coloringPictures.map((p) => [p.id, p] as const))('%s: bộ phận, hình và màu đều hợp lệ', (_, p) => {
    expect(new Set(p.pieces.map(([part]) => part))).toEqual(new Set(Object.keys(p.parts)));
    expect(new Set(pieceKeys(p)).size).toBe(p.pieces.length);
    for (const [, d] of p.pieces) expect(d).not.toMatch(/NaN|undefined/);
    for (const x of Object.values(p.parts)) expect(paintOf(x.paint), x.en).toBeTruthy();
    // Hai bộ phận trùng tên thì nghe xong không biết tô chỗ nào.
    expect(new Set(colorTasks(p).map((t) => t.en)).size).toBe(Object.keys(p.parts).length);
  });

  it('gộp hai máy: giữ tranh của cả hai, cùng tranh thì lấy bản mới hơn', () => {
    const a = { ...freshProgress(), coloring: { fills: { cat: { 'head.1': 'red' } }, done: ['free:cat'] } };
    const b = { ...freshProgress(), coloring: { fills: { cat: { 'head.1': 'blue' }, car: { 'car.1': 'pink' } }, done: ['listen:car'] } };
    expect(mergeProgress(a, b, { aNewer: true }).coloring).toEqual({
      fills: { cat: { 'head.1': 'red' }, car: { 'car.1': 'pink' } },
      done: ['free:cat', 'listen:car'],
    });
  });
});
