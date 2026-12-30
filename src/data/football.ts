import type { SkillLevel, VocabItem } from '../types';
import { CATCH_WORDS, SHADOW_WORDS, SORT_GROUPS, vocab } from './arcade';
import { CLUBS, MORE_SQUADS, SQUADS } from './premierLeague';
import { topics } from './topics';

/** Câu lạc bộ bóng đá: giải đấu, cầu thủ, sơ đồ, từ vựng và câu bình luận. Luật chơi ở utils/footballEngine.ts. */
export type Pos = 'GK' | 'DF' | 'MF' | 'FW';

export interface Club {
  id: string;
  name: string;
  color: string;
  color2: string;
  kit: 'plain' | 'sleeves' | 'stripes';
}

export interface Player {
  id: number;
  name: string;
  clubId: string;
  pos: Pos;
  rating: number;
  /** Mã ngoại hình để vẽ chibi, xem Chibi.tsx. */
  look: string;
}

export const clubName = (c: Club) => `G-${c.name}`;
export const clubOf = (id: string): Club => CLUBS.find((c) => c.id === id) ?? CLUBS[0];
export { CLUBS };

const toPlayers = (squads: typeof SQUADS): Player[] =>
  Object.entries(squads).flatMap(([clubId, list]) =>
    list.map(([id, name, pos, rating, look]) => ({ id, name: `G-${name}`, clubId, pos, rating, look })),
  );
/** Người bổ sung sau cho đủ ghế dự bị. */
export const RESERVES = toPlayers(MORE_SQUADS);
export const PLAYERS: Player[] = [...toPlayers(SQUADS), ...RESERVES];
const byId = new Map(PLAYERS.map((p) => [p.id, p]));
export const playerOf = (id: number) => byId.get(id);

export const POS: Record<Pos, { vi: string; en: string; color: string }> = {
  GK: { vi: 'Thủ môn', en: 'goalkeeper', color: 'bg-amber-700' },
  DF: { vi: 'Hậu vệ', en: 'defender', color: 'bg-sky-700' },
  MF: { vi: 'Tiền vệ', en: 'midfielder', color: 'bg-emerald-700' },
  FW: { vi: 'Tiền đạo', en: 'striker', color: 'bg-rose-700' },
};

/** Vị trí trên sân tính theo %: x từ trái sang phải, y từ khung thành đối phương (0) về khung thành mình (100). */
export interface Slot { pos: Pos; x: number; y: number }
const line = (pos: Pos, y: number, xs: number[]): Slot[] => xs.map((x) => ({ pos, x, y }));
export const FORMATIONS: Record<string, Slot[]> = {
  '4-3-3': [...line('GK', 90, [50]), ...line('DF', 68, [13, 38, 62, 87]), ...line('MF', 42, [22, 50, 78]), ...line('FW', 15, [18, 50, 82])],
  '4-4-2': [...line('GK', 90, [50]), ...line('DF', 68, [13, 38, 62, 87]), ...line('MF', 42, [13, 38, 62, 87]), ...line('FW', 15, [33, 67])],
  '3-5-2': [...line('GK', 90, [50]), ...line('DF', 68, [22, 50, 78]), ...line('MF', 42, [11, 30, 50, 70, 89]), ...line('FW', 15, [33, 67])],
};

export type Tactic = 'attack' | 'balance' | 'defend';
export const TACTICS: { id: Tactic; vi: string; en: string; emoji: string }[] = [
  { id: 'attack', vi: 'Tấn công', en: 'attack', emoji: '⚔️' },
  { id: 'balance', vi: 'Cân bằng', en: 'balance', emoji: '⚖️' },
  { id: 'defend', vi: 'Phòng thủ', en: 'defend', emoji: '🛡️' },
];

export type UpgradeId = 'stadium' | 'ground' | 'fans';
export const UPGRADES: { id: UpgradeId; vi: string; en: string; emoji: string; gain: string }[] = [
  { id: 'stadium', vi: 'Sân vận động', en: 'stadium', emoji: '🏟️', gain: 'Mỗi trận thêm 25 xu' },
  { id: 'ground', vi: 'Sân tập', en: 'training', emoji: '🥅', gain: 'Mỗi vòng thêm 1 buổi tập' },
  { id: 'fans', vi: 'Cổ động viên', en: 'fans', emoji: '📣', gain: 'Cả đội khoẻ hơn khi ra sân' },
];
export const UPGRADE_COST = [300, 600, 1200, 2400];
export const MAX_UPGRADE = UPGRADE_COST.length + 1;

export const COINS_PER_STAR = 20;
export const START_COINS = 200;

// ---------------- Từ vựng ----------------

interface FootballWord { word: string; meaningVi: string; emoji: string; say: string; sayVi: string }
export const FOOTBALL_WORDS: FootballWord[] = [
  { word: 'football', meaningVi: 'bóng đá', emoji: '⚽', say: 'I play football with my friends.', sayVi: 'Tớ đá bóng với các bạn.' },
  { word: 'goal', meaningVi: 'bàn thắng', emoji: '🥅', say: 'He scores a goal!', sayVi: 'Anh ấy ghi một bàn!' },
  { word: 'goalkeeper', meaningVi: 'thủ môn', emoji: '🧤', say: 'The goalkeeper catches the ball.', sayVi: 'Thủ môn bắt được bóng.' },
  { word: 'defender', meaningVi: 'hậu vệ', emoji: '🛡️', say: 'The defender stops the ball.', sayVi: 'Hậu vệ chặn bóng lại.' },
  { word: 'midfielder', meaningVi: 'tiền vệ', emoji: '🏃', say: 'The midfielder runs a lot.', sayVi: 'Tiền vệ chạy rất nhiều.' },
  { word: 'striker', meaningVi: 'tiền đạo', emoji: '🎯', say: 'The striker shoots the ball.', sayVi: 'Tiền đạo sút bóng.' },
  { word: 'coach', meaningVi: 'huấn luyện viên', emoji: '📋', say: 'The coach helps the team.', sayVi: 'Huấn luyện viên giúp cả đội.' },
  { word: 'referee', meaningVi: 'trọng tài', emoji: '🟨', say: 'The referee has a yellow card.', sayVi: 'Trọng tài có thẻ vàng.' },
  { word: 'stadium', meaningVi: 'sân vận động', emoji: '🏟️', say: 'The stadium is very big.', sayVi: 'Sân vận động rất to.' },
  { word: 'fans', meaningVi: 'cổ động viên', emoji: '📣', say: 'The fans sing a song.', sayVi: 'Cổ động viên hát vang.' },
  { word: 'team', meaningVi: 'đội bóng', emoji: '🤝', say: 'We are a good team.', sayVi: 'Chúng mình là một đội giỏi.' },
  { word: 'captain', meaningVi: 'đội trưởng', emoji: '💪', say: 'She is the captain of the team.', sayVi: 'Chị ấy là đội trưởng.' },
  { word: 'pass', meaningVi: 'chuyền bóng', emoji: '↗️', say: 'Pass the ball to me!', sayVi: 'Chuyền bóng cho tớ!' },
  { word: 'shoot', meaningVi: 'sút bóng', emoji: '💥', say: 'Shoot the ball into the goal!', sayVi: 'Sút bóng vào khung thành!' },
  { word: 'whistle', meaningVi: 'cái còi', emoji: '😙', say: 'The referee blows the whistle.', sayVi: 'Trọng tài thổi còi.' },
  { word: 'trophy', meaningVi: 'chiếc cúp', emoji: '🏆', say: 'We win the trophy!', sayVi: 'Chúng mình giành cúp!' },
  { word: 'win', meaningVi: 'chiến thắng', emoji: '🎉', say: 'We can win this game.', sayVi: 'Mình thắng trận này được đấy.' },
  { word: 'training', meaningVi: 'buổi tập', emoji: '🏋️', say: 'Training makes us strong.', sayVi: 'Tập luyện giúp mình khoẻ.' },
];

export const FOOTBALL_LINES = {
  welcome: 'Welcome to your football club!',
  kickoff: 'Kick off! Let us play!',
  shoot: 'Choose left, middle or right. Shoot!',
  goal: 'Goal! What a great shot!',
  keeper: 'The goalkeeper saves it!',
  lost: 'Oh no! We lost the ball.',
  dive: 'They are shooting! Save the ball!',
  save: 'Great save!',
  concede: 'They score a goal.',
  wide: 'The ball goes wide!',
  won: 'We win! Well done, team!',
  draw: 'It is a draw. Good game!',
  beaten: 'We lose today. Let us train more!',
  trained: 'Great training! Your player is better now.',
  champion: 'We are the champions!',
};

export const footballVoiceLines = () => [
  ...Object.values(FOOTBALL_LINES),
  ...FOOTBALL_WORDS.flatMap((w) => [`${w.word}.`, w.say]),
];

export interface Question {
  kind: 'picture' | 'listen' | 'meaning';
  answer: { word: string; meaningVi: string; emoji: string; say?: string; sayVi?: string };
  options: { word: string; emoji: string }[];
}

const pickOne = <T,>(list: T[], rnd: () => number) => list[Math.floor(rnd() * list.length)];

/** Hỏi bằng hình thì chỉ dùng các từ đã chọn tay ở Khu trò chơi (nhìn hình là biết ngay). */
export function makeQuestion(level: SkillLevel, avoid: string[] = [], rnd: () => number = Math.random): Question {
  const kind = pickOne(['picture', 'listen', 'meaning'] as const, rnd);
  let pool: Question['answer'][];
  if (kind === 'meaning') {
    const words: VocabItem[] = topics.flatMap((t) => t.vocab).filter((v) => v.levels.includes(level));
    // Một nửa số câu hỏi nghĩa là từ bóng đá.
    pool = rnd() < 0.5 ? FOOTBALL_WORDS : words;
  } else {
    pool = [...new Set([...CATCH_WORDS[level], ...SHADOW_WORDS[level], ...SORT_GROUPS.flatMap((g) => g.words[level])])].map(vocab);
  }
  const answer = pickOne(pool.filter((w) => !avoid.includes(w.word)), rnd);
  const options = [answer];
  while (options.length < 3) {
    const w = pickOne(pool, rnd);
    if (options.every((o) => o.word !== w.word && o.emoji !== w.emoji && o.meaningVi !== w.meaningVi)) options.push(w);
  }
  options.sort((a, b) => a.word.localeCompare(b.word));
  const shift = Math.floor(rnd() * 3);
  return { kind, answer, options: [...options.slice(shift), ...options.slice(0, shift)] };
}
