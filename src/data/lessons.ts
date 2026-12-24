import type { GameId, Lesson, SkillLevel, Topic, VocabItem } from '../types';

/**
 * Lộ trình bài học: chia một chủ đề thành các bài nhỏ, khó dần.
 *
 * Khác với "chơi tự do" (bốc ngẫu nhiên từ cả kho từ của cấp), mỗi bài chỉ dạy
 * 4-5 từ mới và các trò chơi chỉ lấy trong phạm vi *những từ đã học tới bài đó*
 * — nên bài 1 rất nhẹ và càng về sau càng nhiều từ để ôn.
 *
 * Bài tự nâng cấp độ theo nội dung: bài 1-3 dùng từ cấp 1, bài 4-6 cấp 2,
 * bài 7-10 cấp 3. Bé đi hết lộ trình là đi hết cả ba tầng từ vựng.
 */

/** Ba bước cố định của mọi bài: học từ → luyện tập → kiểm tra. */
const STEPS: Record<'easy' | 'mid' | 'hard', [GameId, GameId, GameId]> = {
  easy: ['flashcard', 'memory', 'quiz'],
  mid: ['flashcard', 'balloon', 'spell'],
  hard: ['flashcard', 'missing', 'sentence'],
};

interface LessonSeed {
  title: string;
  emoji: string;
  level: SkillLevel;
  words: string[];
  steps: keyof typeof STEPS;
}

const ANIMAL_LESSONS: LessonSeed[] = [
  // --- Cấp 1: từ ngắn, con vật quen thuộc ---
  { title: 'Thú cưng quanh nhà', emoji: '🐱', level: 'level1', steps: 'easy',
    words: ['an-cat', 'an-dog', 'an-bird', 'an-fish', 'an-hen'] },
  { title: 'Ở nông trại', emoji: '🐄', level: 'level1', steps: 'easy',
    words: ['an-pig', 'an-cow', 'an-duck', 'an-ant', 'an-bee'] },
  { title: 'Trong rừng', emoji: '🦁', level: 'level1', steps: 'easy',
    words: ['an-lion', 'an-bear', 'an-fox', 'an-owl', 'an-frog'] },

  // --- Cấp 2: từ dài hơn, câu 6-7 từ ---
  { title: 'Nhảy và leo trèo', emoji: '🐒', level: 'level2', steps: 'mid',
    words: ['an-rabbit', 'an-monkey', 'an-horse', 'an-sheep', 'an-goat'] },
  { title: 'Nhỏ mà nhanh', emoji: '🐭', level: 'level2', steps: 'mid',
    words: ['an-mouse', 'an-snake', 'an-turtle', 'an-spider', 'an-zebra'] },
  { title: 'To lớn và mạnh mẽ', emoji: '🐼', level: 'level2', steps: 'mid',
    words: ['an-panda', 'an-tiger', 'an-shark', 'an-camel', 'an-whale'] },

  // --- Cấp 3: từ nhiều âm tiết, câu 9-10 từ ---
  { title: 'Khổng lồ châu Phi', emoji: '🐘', level: 'level3', steps: 'hard',
    words: ['an-elephant', 'an-giraffe', 'an-leopard', 'an-chameleon'] },
  { title: 'Dưới đại dương', emoji: '🐬', level: 'level3', steps: 'hard',
    words: ['an-dolphin', 'an-octopus', 'an-jellyfish', 'an-penguin'] },
  { title: 'Cánh và lông vũ', emoji: '🦋', level: 'level3', steps: 'hard',
    words: ['an-butterfly', 'an-peacock', 'an-flamingo', 'an-hedgehog'] },
  { title: 'Khắp thế giới', emoji: '🦘', level: 'level3', steps: 'hard',
    words: ['an-crocodile', 'an-kangaroo', 'an-squirrel', 'an-rhinoceros'] },
];

function build(topicId: string, seeds: LessonSeed[]): Lesson[] {
  return seeds.map((seed, i) => ({
    id: `${topicId}-l${i + 1}`,
    topicId,
    index: i + 1,
    title: seed.title,
    emoji: seed.emoji,
    level: seed.level,
    newWords: seed.words,
    steps: STEPS[seed.steps],
  }));
}

export const LESSONS: Record<string, Lesson[]> = {
  animals: build('animals', ANIMAL_LESSONS),
};

export function lessonsFor(topicId: string): Lesson[] {
  return LESSONS[topicId] ?? [];
}

export function hasLessons(topicId: string): boolean {
  return lessonsFor(topicId).length > 0;
}

export function findLesson(lessonId: string): Lesson | undefined {
  return Object.values(LESSONS).flat().find((l) => l.id === lessonId);
}

/**
 * Kho từ dùng cho các trò chơi của một bài: từ mới của bài CỘNG từ của các bài
 * trước cùng cấp độ. Nhờ vậy mỗi bài vừa học từ mới vừa ôn lại từ đã học, và
 * trò chơi luôn có đủ nguyên liệu khi càng về sau.
 */
export function lessonPool(lesson: Lesson): string[] {
  const all = lessonsFor(lesson.topicId);
  return all
    .filter((l) => l.index <= lesson.index && l.level === lesson.level)
    .flatMap((l) => l.newWords);
}

/** Dựng một "chủ đề ảo" chỉ chứa các từ trong phạm vi bài — trò chơi dùng được ngay. */
export function lessonTopic(topic: Topic, lesson: Lesson): Topic {
  const pool = new Set(lessonPool(lesson));
  return { ...topic, vocab: topic.vocab.filter((v) => pool.has(v.id)) };
}

export function newWordsOf(topic: Topic, lesson: Lesson): VocabItem[] {
  return lesson.newWords
    .map((id) => topic.vocab.find((v) => v.id === id))
    .filter((v): v is VocabItem => v !== undefined);
}
