import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useAuth } from '../useAuth';
import { gamesDoneAt, loadProgressFor, topicsClearedAt, useProgress } from '../useProgress';
import { TOPICS_TO_UNLOCK_NEXT, gamesForLevel } from '../../data/levels';

beforeEach(() => localStorage.clear());

describe('useAuth.createKid', () => {
  // Hồi quy: trước đây màn đăng nhập gọi createKid rồi loginKid ngay, nhưng loginKid
  // đọc phải mảng accounts cũ -> 'not-found' -> bấm "Bắt đầu chơi" không có gì xảy ra.
  it('signIn = true thì vào thẳng phiên của bé vừa tạo', () => {
    const { result } = renderHook(() => useAuth());
    expect(result.current.currentUser).toBeNull();

    act(() => {
      result.current.createKid('Bi', '🦊', '', true);
    });

    expect(result.current.currentUser).not.toBeNull();
    expect(result.current.currentUser?.name).toBe('Bi');
    expect(result.current.currentUser?.role).toBe('kid');
    expect(result.current.kids).toHaveLength(1);
  });

  it('không truyền signIn thì người lớn vẫn ở nguyên phiên quản trị', () => {
    const { result } = renderHook(() => useAuth());
    act(() => {
      result.current.loginAdmin('admin', 'admin123');
    });
    expect(result.current.role).toBe('admin');

    act(() => {
      result.current.createKid('Mi', '🐨');
    });

    expect(result.current.role).toBe('admin');
    expect(result.current.kids).toHaveLength(1);
  });

  it('đăng nhập lại bằng PIN hoạt động sau khi tạo', () => {
    const { result } = renderHook(() => useAuth());
    let id = '';
    act(() => {
      id = result.current.createKid('Na', '🐯', '1234').id;
    });
    act(() => {
      expect(result.current.loginKid(id, '0000')).toBe('wrong-pin');
    });
    expect(result.current.currentUser).toBeNull();
    act(() => {
      expect(result.current.loginKid(id, '1234')).toBeNull();
    });
    expect(result.current.currentUser?.name).toBe('Na');
  });
});

describe('useProgress.buy', () => {
  // Hồi quy: cờ `ok` được đặt bên trong hàm cập nhật nên lúc return vẫn là false,
  // khiến màn thú cưng luôn báo "Chưa đủ sao" dù đã trừ sao và nhận quà.
  it('trả về true khi đủ sao, và trừ đúng số sao', () => {
    const { result } = renderHook(() => useProgress('kid-1'));
    act(() => {
      result.current.recordExam({ examId: 'e1', title: 'Đề thử', kind: 'practice', score: 10, total: 10 }); // +5 sao
    });
    expect(result.current.progress.stars).toBe(5);

    let ok: boolean | undefined;
    act(() => {
      ok = result.current.buy(3, 'sticker', 'star');
    });

    expect(ok).toBe(true);
    expect(result.current.progress.stars).toBe(2);
    expect(result.current.progress.unlockedStickers).toContain('star');
  });

  it('trả về false khi không đủ sao và không trừ gì', () => {
    const { result } = renderHook(() => useProgress('kid-2'));
    let ok: boolean | undefined;
    act(() => {
      ok = result.current.buy(99, 'sticker', 'crown');
    });
    expect(ok).toBe(false);
    expect(result.current.progress.stars).toBe(0);
    expect(result.current.progress.unlockedStickers).toEqual([]);
  });

  it('không mua lại món đã có', () => {
    const { result } = renderHook(() => useProgress('kid-3'));
    act(() => {
      result.current.recordExam({ examId: 'e1', title: 'Đề thử', kind: 'practice', score: 10, total: 10 });
    });
    act(() => {
      result.current.buy(3, 'sticker', 'star');
    });
    const starsAfterFirst = result.current.progress.stars;
    let second: boolean | undefined;
    act(() => {
      second = result.current.buy(3, 'sticker', 'star');
    });
    expect(second).toBe(false);
    expect(result.current.progress.stars).toBe(starsAfterFirst);
  });
});

describe('useProgress: tiến độ tách theo cấp & mở khoá', () => {
  it('chơi xong ở cấp 1 không làm cấp 3 hiện "đã xong"', () => {
    const { result } = renderHook(() => useProgress('kid-4'));
    act(() => {
      result.current.completeGame('animals', 'memory', 3);
    });
    expect(gamesDoneAt(result.current.progress, 'level1', 'animals')).toContain('memory');
    expect(gamesDoneAt(result.current.progress, 'level3', 'animals')).toEqual([]);
  });

  it('phá đảo đủ số chủ đề thì mở cấp kế tiếp đúng một lần', () => {
    const { result } = renderHook(() => useProgress('kid-5'));
    const games = gamesForLevel('level1');
    const topics = ['animals', 'food', 'colors'].slice(0, TOPICS_TO_UNLOCK_NEXT);

    expect(result.current.progress.highestUnlocked).toBe('level1');
    expect(result.current.unlockedLevels).toEqual(['level1']);

    for (const topic of topics) {
      for (const g of games) {
        act(() => {
          result.current.completeGame(topic, g, 1);
        });
      }
    }

    expect(topicsClearedAt(result.current.progress, 'level1')).toBe(TOPICS_TO_UNLOCK_NEXT);
    expect(result.current.progress.highestUnlocked).toBe('level2');
    expect(result.current.unlockedLevels).toEqual(['level1', 'level2']);
    expect(result.current.justUnlocked).toBe('level2');
  });

  it('sao chỉ cộng một lần cho mỗi game, chơi lại không cộng thêm tiến độ', () => {
    const { result } = renderHook(() => useProgress('kid-6'));
    act(() => {
      result.current.completeGame('animals', 'memory', 3);
    });
    act(() => {
      result.current.completeGame('animals', 'memory', 3);
    });
    expect(gamesDoneAt(result.current.progress, 'level1', 'animals')).toEqual(['memory']);
    expect(result.current.progress.stars).toBe(6); // sao vẫn thưởng mỗi lượt chơi
  });

  it('migrate dữ liệu v1 vào đúng cấp, không tụt cấp đã mở', () => {
    localStorage.setItem(
      'kea.progress.v2.kid-old',
      JSON.stringify({ level: 'level2', stars: 9, completedGames: { animals: ['memory', 'balloon'] } }),
    );
    const p = loadProgressFor('kid-old');
    expect(p.completedGames.level2?.animals).toEqual(['memory', 'balloon']);
    expect(p.completedGames.level1).toBeUndefined();
    expect(p.highestUnlocked).toBe('level2');
  });

  it('mỗi bé có hồ sơ tiến độ riêng', () => {
    const a = renderHook(() => useProgress('kid-a'));
    act(() => {
      a.result.current.completeGame('animals', 'memory', 3);
    });
    const b = renderHook(() => useProgress('kid-b'));
    expect(gamesDoneAt(b.result.current.progress, 'level1', 'animals')).toEqual([]);
    expect(b.result.current.progress.stars).toBe(0);
  });
});
