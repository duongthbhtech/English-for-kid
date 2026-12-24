import { describe, expect, it } from 'vitest';
import { LESSONS, findLesson, hasLessons, lessonPool, lessonTopic, lessonsFor, newWordsOf } from '../lessons';
import { topics } from '../topics';
import { DIFFICULTY } from '../levels';
import { freshProgress, isLessonDone, isLessonUnlocked, lessonsCompleted } from '../../hooks/useProgress';
import type { UserProgress } from '../../types';

const animals = topics.find((t) => t.id === 'animals')!;
const lessons = lessonsFor('animals');

/* Mọi chủ đề đều phải thoả các điều kiện dưới đây — kiểm từng chủ đề một. */
describe.each(topics.map((t) => [t.id, t.titleVi] as const))(
  'lộ trình bài học: %s',
  (topicId, titleVi) => {
    const topic = topics.find((t) => t.id === topicId)!;
    const ls = lessonsFor(topicId);

    it(`"${titleVi}" có đúng 10 bài, đánh số liên tục`, () => {
      expect(hasLessons(topicId)).toBe(true);
      expect(ls).toHaveLength(10);
      expect(ls.map((l) => l.index)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    });

    it('khó dần: 3 bài cấp 1 → 3 bài cấp 2 → 4 bài cấp 3', () => {
      expect(ls.slice(0, 3).every((l) => l.level === 'level1')).toBe(true);
      expect(ls.slice(3, 6).every((l) => l.level === 'level2')).toBe(true);
      expect(ls.slice(6).every((l) => l.level === 'level3')).toBe(true);
    });

    it('phủ hết từ vựng của chủ đề, không sót không trùng', () => {
      const used = ls.flatMap((l) => l.newWords);
      expect(new Set(used).size, 'có từ bị lặp giữa các bài').toBe(used.length);
      expect(used.sort()).toEqual(topic.vocab.map((v) => v.id).sort());
    });

    // Gán sai cấp thì trò chơi sẽ LỌC MẤT từ đó mà không báo lỗi — rất khó thấy bằng mắt.
    it('mọi từ trong bài đều có thật và đúng cấp độ của bài', () => {
      for (const l of ls) {
        expect(newWordsOf(topic, l), `${l.id}: có id không tồn tại`).toHaveLength(l.newWords.length);
        for (const w of newWordsOf(topic, l)) {
          expect(w.levels.includes(l.level), `${l.id}: ${w.id} sai cấp`).toBe(true);
        }
      }
    });

    it('bước đầu luôn là học từ, các bước không trùng nhau', () => {
      for (const l of ls) {
        expect(l.steps[0]).toBe('flashcard');
        expect(new Set(l.steps).size, `${l.id}: có bước lặp`).toBe(l.steps.length);
      }
    });

    // Lỗ hổng cũ: cả 60 bài không có bước nào luyện nói, dù app hứa dạy giao tiếp.
    it('bài cuối mỗi cấp (3, 6, 10) có bước luyện nói, bài khác thì không', () => {
      for (const l of ls) {
        const boss = [3, 6, 10].includes(l.index);
        expect(l.isBoss, `${l.id}`).toBe(boss);
        expect(l.steps.includes('speak'), `${l.id}`).toBe(boss);
        expect(l.steps).toHaveLength(boss ? 5 : 3);
      }
    });

    it('bước nói chạy được: chủ đề có hội thoại cho đúng cấp của bài', () => {
      for (const l of ls.filter((x) => x.isBoss)) {
        expect(topic.roleplay[l.level]?.length, `${l.id}: thiếu hội thoại`).toBeGreaterThan(0);
      }
    });

    it('tiêu đề và emoji không trùng nhau giữa các bài', () => {
      expect(new Set(ls.map((l) => l.title)).size).toBe(ls.length);
      for (const l of ls) {
        expect(l.title.trim().length, l.id).toBeGreaterThan(3);
        expect(l.emoji.trim(), l.id).toBeTruthy();
      }
    });

    it('bài nào cũng đủ từ cho trò chơi chạy', () => {
      for (const l of ls) {
        const pool = lessonPool(l).length;
        expect(pool, `${l.id} chỉ có ${pool} từ`).toBeGreaterThanOrEqual(3);
        expect(lessonTopic(topic, l).vocab).toHaveLength(pool);
      }
    });
  },
);

describe('phạm vi từ của mỗi bài', () => {
  it('bài sau có nhiều từ hơn bài trước trong cùng cấp', () => {
    // Suy từ dữ liệu thay vì gán cứng, để đổi số từ mỗi bài không làm hỏng test.
    const n = (i: number) => lessonPool(lessons[i]).length;
    expect(n(0)).toBe(lessons[0].newWords.length);
    expect(n(1)).toBe(n(0) + lessons[1].newWords.length);
    expect(n(2)).toBe(n(1) + lessons[2].newWords.length);
    // Sang cấp mới thì bắt đầu lại từ nhỏ
    expect(n(3)).toBe(lessons[3].newWords.length);
    expect(n(3)).toBeLessThan(n(2));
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
  it('mỗi bài có 8–10 từ mới, đủ cho trò chơi chạy', () => {
    for (const l of lessons) {
      expect(l.newWords.length, `${l.id}`).toBeGreaterThanOrEqual(8);
      expect(l.newWords.length, `${l.id}`).toBeLessThanOrEqual(10);
    }
    expect(lessonPool(lessons[0]).length).toBeGreaterThanOrEqual(DIFFICULTY.level1.options);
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

  it('mọi chủ đề trong app đều đã có lộ trình', () => {
    expect(Object.keys(LESSONS).sort()).toEqual(topics.map((t) => t.id).sort());
  });

  it('id bài không trùng nhau trên toàn app', () => {
    const ids = Object.values(LESSONS).flat().map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toHaveLength(60);
  });
});
