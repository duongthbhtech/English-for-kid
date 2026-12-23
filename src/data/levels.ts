import type { AgeLevel, GameId } from '../types';

export const LEVEL_META: Record<AgeLevel, { label: string; ages: string; emoji: string }> = {
  level1: { label: 'Nhí tí hon', ages: '5 – 6 tuổi', emoji: '🐣' },
  level2: { label: 'Khám phá', ages: '7 – 8 tuổi', emoji: '🚀' },
  level3: { label: 'Siêu sao', ages: '8 – 9 tuổi', emoji: '🏆' },
};

export const GAME_META: Record<GameId, { title: string; emoji: string; subtitle: string; stars: number }> = {
  flashcard: { title: 'Thẻ học từ mới', emoji: '📚', subtitle: 'Xem hình, nghe và nhớ', stars: 2 },
  memory: { title: 'Lật thẻ tìm cặp', emoji: '🃏', subtitle: 'Ghép hình với chữ', stars: 3 },
  balloon: { title: 'Bắt bóng bay', emoji: '🎈', subtitle: 'Nghe và bấm đúng bóng', stars: 3 },
  quiz: { title: 'Nghe và chọn', emoji: '🧠', subtitle: 'Chọn hình đúng', stars: 3 },
  oddone: { title: 'Tìm từ lạc', emoji: '🔍', subtitle: 'Từ nào không cùng nhóm?', stars: 3 },
  missing: { title: 'Chữ cái trốn đâu rồi?', emoji: '🔤', subtitle: 'Điền chữ còn thiếu', stars: 3 },
  spell: { title: 'Xếp chữ', emoji: '✏️', subtitle: 'Đánh vần cả từ', stars: 3 },
  sentence: { title: 'Đoàn tàu ghép câu', emoji: '🚂', subtitle: 'Ghép thành câu hoàn chỉnh', stars: 3 },
  simon: { title: 'Simon Says', emoji: '🙌', subtitle: 'Nghe lệnh và làm theo', stars: 4 },
  speak: { title: 'Thử thách giao tiếp', emoji: '🎤', subtitle: 'Nói chuyện với bạn mới', stars: 5 },
};

export interface Stage {
  key: string;
  title: string;
  subtitle: string;
  emoji: string;
  games: GameId[];
}

/**
 * Each topic is split into 3 stages (~5 minutes total). A stage unlocks when the child
 * has finished at least one game from the previous stage, so there is plenty of choice
 * without a long forced queue.
 */
export const LEVEL_STAGES: Record<AgeLevel, Stage[]> = {
  level1: [
    { key: 'learn', title: 'Làm quen', subtitle: 'Gặp gỡ từ mới', emoji: '🌱', games: ['flashcard', 'memory'] },
    { key: 'practice', title: 'Luyện tập', subtitle: 'Nghe và chọn', emoji: '⚡', games: ['balloon', 'quiz', 'oddone'] },
    { key: 'talk', title: 'Giao tiếp', subtitle: 'Nói thử nào!', emoji: '🎤', games: ['simon', 'speak'] },
  ],
  level2: [
    { key: 'learn', title: 'Làm quen', subtitle: 'Gặp gỡ từ mới', emoji: '🌱', games: ['flashcard', 'memory'] },
    {
      key: 'practice',
      title: 'Luyện tập',
      subtitle: 'Đánh vần & ghép câu',
      emoji: '⚡',
      games: ['balloon', 'quiz', 'missing', 'spell', 'sentence', 'oddone'],
    },
    { key: 'talk', title: 'Giao tiếp', subtitle: 'Thử thách nói', emoji: '🎤', games: ['simon', 'speak'] },
  ],
  level3: [
    { key: 'learn', title: 'Làm quen', subtitle: 'Từ vựng nâng cao', emoji: '🌱', games: ['flashcard', 'memory', 'oddone'] },
    {
      key: 'practice',
      title: 'Luyện tập',
      subtitle: 'Đánh vần & ngữ pháp',
      emoji: '⚡',
      games: ['missing', 'spell', 'sentence', 'quiz'],
    },
    { key: 'talk', title: 'Giao tiếp', subtitle: 'Hội thoại nhiều lượt', emoji: '🎤', games: ['simon', 'speak'] },
  ],
};

/** Flat list of every game playable at a level — used for progress counters. */
export function gamesForLevel(level: AgeLevel): GameId[] {
  return LEVEL_STAGES[level].flatMap((s) => s.games);
}
