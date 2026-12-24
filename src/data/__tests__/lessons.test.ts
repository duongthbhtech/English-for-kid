import { describe, expect, it } from 'vitest';
import { LESSONS, findLesson, hasLessons, lessonPool, lessonTopic, lessonsFor, newWordsOf } from '../lessons';
import { topics } from '../topics';
import { DIFFICULTY } from '../levels';
import { freshProgress, isLessonDone, isLessonUnlocked, lessonsCompleted } from '../../hooks/useProgress';
import type { UserProgress } from '../../types';

const animals = topics.find((t) => t.id === 'animals')!;
const lessons = lessonsFor('animals');

describe('lộ trình bài học Động vật', () => {
  it('có đúng 10 bài, đánh số liên tục', () => {
    expect(lessons).toHaveLength(10);
    expect(lessons.map((l) => l.index)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(hasLessons('animals')).toBe(true);
    expect(hasLessons('food')).toBe(false);
  });

  it('khó dần: cấp 1 → cấp 2 → cấp 3', () => {
    expect(lessons.slice(0, 3).every((l) => l.level === 'level1')).toBe(true);
    expect(lessons.slice(3, 6).every((l) => l.level === 'level2')).toBe(true);
    expect(lessons.slice(6).every((l) => l.level === 'level3')).toBe(true);
  });

  it('phủ hết từ vựng của chủ đề, không sót không trùng', () => {
    const used = lessons.flatMap((l) => l.newWords);
    expect(new Set(used).size, 'có từ bị lặp giữa các bài').toBe(used.length);
    expect(used.sort()).toEqual(animals.vocab.map((v) => v.id).sort());
  });

  it('mọi id từ trong bài đều có thật trong chủ đề', () => {
    for (const l of lessons) {
      for (const id of l.newWords) {
        expect(animals.vocab.some((v) => v.id === id), `${l.id}: không có từ ${id}`).toBe(true);
      }
      // Từ của bài phải đúng cấp độ của bài, nếu không trò chơi sẽ lọc mất.
      for (const w of newWordsOf(animals, l)) {
        expect(w.levels.includes(l.level), `${l.id}: ${w.id} sai cấp`).toBe(true);
      }
    }
  });

  it('mỗi bài có đúng 3 bước, bước đầu luôn là học từ', () => {
    for (const l of lessons) {
      expect(l.steps).toHaveLength(3);
      expect(l.steps[0]).toBe('flashcard');
      expect(new Set(l.steps).size).toBe(3);
    }
  });
});

describe('phạm vi từ của mỗi bài', () => {
  it('bài sau có nhiều từ hơn bài trước trong cùng cấp', () => {
    expect(lessonPool(lessons[0])).toHaveLength(5);
    expect(lessonPool(lessons[1])).toHaveLength(10);
    expect(lessonPool(lessons[2])).toHaveLength(15);
    // Sang cấp mới thì bắt đầu lại từ nhỏ
    expect(lessonPool(lessons[3])).toHaveLength(5);
  });

  it('không trộn từ của cấp khác vào bài', () => {
    for (const l of lessons) {
      const vt = lessonTopic(animals, l);
      for (const v of vt.vocab) {
        expect(v.levels.includes(l.level), `${l.id}: lọt từ ${v.id}`).toBe(true);
      }
    }
  });

  it('chủ đề ảo giữ nguyên mọi thứ trừ danh sách từ', () => {
    const vt = lessonTopic(animals, lessons[0]);
    expect(vt.id).toBe(animals.id);
    expect(vt.roleplay).toBe(animals.roleplay);
    expect(vt.vocab.length).toBeLessThan(animals.vocab.length);
  });

  // Bài 1 chỉ 5 từ — các trò chơi phải tự thu nhỏ chứ không được vỡ.
  it('bài đầu tuy ít từ vẫn đủ cho trò chơi chạy', () => {
    const pool = lessonPool(lessons[0]).length;
    expect(pool).toBeGreaterThanOrEqual(DIFFICULTY.level1.options);
    expect(pool).toBeGreaterThanOrEqual(3);
  });
});

describe('mở khoá bài học', () => {
  const withSteps = (steps: Record<string, string[]>): UserProgress =>
    ({ ...freshProgress(), lessonSteps: steps } as UserProgress);

  it('bài 1 luôn mở, bài 2 thì chưa', () => {
    const p = freshProgress();
    expect(isLessonUnlocked(p, lessons[0], lessons)).toBe(true);
    expect(isLessonUnlocked(p, lessons[1], lessons)).toBe(false);
  });

  it('phải xong cả 3 bước mới tính là hoàn thành bài', () => {
    const partial = withSteps({ 'animals-l1': ['flashcard', 'memory'] });
    expect(isLessonDone(partial, lessons[0])).toBe(false);
    expect(isLessonUnlocked(partial, lessons[1], lessons)).toBe(false);

    const full = withSteps({ 'animals-l1': [...lessons[0].steps] });
    expect(isLessonDone(full, lessons[0])).toBe(true);
    expect(isLessonUnlocked(full, lessons[1], lessons)).toBe(true);
  });

  it('đếm đúng số bài đã xong', () => {
    const p = withSteps({
      'animals-l1': [...lessons[0].steps],
      'animals-l2': [...lessons[1].steps],
      'animals-l3': ['flashcard'],
    });
    expect(lessonsCompleted(p, lessons)).toBe(2);
  });

  it('tìm được bài theo id', () => {
    expect(findLesson('animals-l7')?.title).toBe(lessons[6].title);
    expect(findLesson('khong-co')).toBeUndefined();
  });

  it('chỉ khai báo bài cho chủ đề đã soạn', () => {
    expect(Object.keys(LESSONS)).toEqual(['animals']);
  });
});
