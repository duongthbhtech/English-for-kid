import type { AgeLevel, GameId } from '../types';

export const LEVEL_META: Record<AgeLevel, { label: string; ages: string; emoji: string }> = {
  level1: { label: 'Nhí tí hon', ages: '5 – 6 tuổi', emoji: '🐣' },
  level2: { label: 'Khám phá', ages: '7 – 8 tuổi', emoji: '🚀' },
  level3: { label: 'Siêu sao', ages: '8 – 9 tuổi', emoji: '🏆' },
};

export const GAME_META: Record<GameId, { title: string; emoji: string; subtitle: string }> = {
  memory: { title: 'Lật thẻ tìm cặp', emoji: '🃏', subtitle: 'Làm quen từ mới' },
  balloon: { title: 'Bắt bóng bay', emoji: '🎈', subtitle: 'Nghe và chọn đúng' },
  spell: { title: 'Xếp chữ', emoji: '✏️', subtitle: 'Học đánh vần' },
  sentence: { title: 'Đoàn tàu ghép câu', emoji: '🚂', subtitle: 'Ghép thành câu' },
  speak: { title: 'Thử thách giao tiếp', emoji: '🎤', subtitle: 'Nói chuyện với bạn mới' },
};

/** Game order inside a topic hub, per age level (last one is always the speaking boss). */
export const LEVEL_GAMES: Record<AgeLevel, GameId[]> = {
  level1: ['memory', 'balloon', 'speak'],
  level2: ['balloon', 'spell', 'sentence', 'speak'],
  level3: ['spell', 'sentence', 'speak'],
};
