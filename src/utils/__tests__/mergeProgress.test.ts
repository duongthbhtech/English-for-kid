import { describe, expect, it } from 'vitest';
import { mergeProgress } from '../mergeProgress';
import { defaultProgress } from '../../hooks/useProgress';
import type { UserProgress } from '../../types';

const base = (patch: Partial<UserProgress>): UserProgress => ({ ...defaultProgress, ...patch });

describe('gộp tiến độ hai máy', () => {
  it('không mất game đã chơi xong ở máy kia', () => {
    const home = base({ completedGames: { level1: { animals: ['memory', 'balloon'] } } });
    const office = base({ completedGames: { level1: { animals: ['memory', 'quiz'], food: ['flashcard'] } } });
    const m = mergeProgress(home, office);
    expect(m.completedGames.level1?.animals.sort()).toEqual(['balloon', 'memory', 'quiz']);
    expect(m.completedGames.level1?.food).toEqual(['flashcard']);
  });

  it('không làm tụt số sao', () => {
    const m = mergeProgress(base({ stars: 12 }), base({ stars: 30 }));
    expect(m.stars).toBe(30);
  });

  it('giữ cấp cao nhất đã mở', () => {
    const m = mergeProgress(base({ highestUnlocked: 'level1' }), base({ highestUnlocked: 'level3' }));
    expect(m.highestUnlocked).toBe('level3');
  });

  it('hợp sticker và phụ kiện, không trùng', () => {
    const m = mergeProgress(
      base({ unlockedStickers: ['star', 'rainbow'], petAccessories: ['cap'] }),
      base({ unlockedStickers: ['rainbow', 'rocket'], petAccessories: ['cap', 'bone'] }),
    );
    expect(m.unlockedStickers.sort()).toEqual(['rainbow', 'rocket', 'star']);
    expect(m.petAccessories.sort()).toEqual(['bone', 'cap']);
  });

  it('không giữ hai cấp lẫn lộn — mỗi cấp một bộ riêng', () => {
    const a = base({ completedGames: { level1: { animals: ['memory'] } } });
    const b = base({ completedGames: { level3: { animals: ['spell'] } } });
    const m = mergeProgress(a, b);
    expect(m.completedGames.level1?.animals).toEqual(['memory']);
    expect(m.completedGames.level3?.animals).toEqual(['spell']);
  });

  it('trộn lịch sử làm đề, bỏ bản ghi trùng, mới nhất lên đầu', () => {
    const r1 = { examId: 'exam', level: 'level1' as const, score: 8, total: 10, takenAt: '2026-12-01T10:00:00.000Z' };
    const r2 = { examId: 'exam', level: 'level1' as const, score: 9, total: 10, takenAt: '2026-12-02T10:00:00.000Z' };
    const m = mergeProgress(base({ examHistory: [r1] }), base({ examHistory: [r2, r1] }));
    expect(m.examHistory).toHaveLength(2);
    expect(m.examHistory![0].takenAt).toBe(r2.takenAt);
  });

  it('lấy tên thú cưng của bản ghi mới hơn', () => {
    const a = base({ petName: 'Bông' });
    const b = base({ petName: 'Mít' });
    expect(mergeProgress(a, b, { aNewer: true }).petName).toBe('Bông');
    expect(mergeProgress(a, b, { aNewer: false }).petName).toBe('Mít');
  });

  it('gộp hai chiều cho kết quả giống nhau ở các trường cộng dồn', () => {
    const a = base({ stars: 7, completedGames: { level1: { animals: ['memory'] } } });
    const b = base({ stars: 11, completedGames: { level1: { animals: ['quiz'] } } });
    const ab = mergeProgress(a, b);
    const ba = mergeProgress(b, a);
    expect(ab.stars).toBe(ba.stars);
    expect(ab.completedGames.level1?.animals.sort()).toEqual(ba.completedGames.level1?.animals.sort());
  });
});
