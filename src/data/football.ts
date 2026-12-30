import { quizVoiceLines } from './footballQuiz';
import { CLUBS, FULL_SQUADS, MORE_SQUADS, SQUADS } from './premierLeague';

/** Câu lạc bộ bóng đá: giải đấu, cầu thủ, sơ đồ và câu bình luận. Luật chơi ở utils/footballEngine.ts. */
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
/** Người bổ sung sau, theo từng đợt; xem withReserves. */
export const RESERVES = [toPlayers(MORE_SQUADS), toPlayers(FULL_SQUADS)];
export const PLAYERS: Player[] = [...toPlayers(SQUADS), ...RESERVES.flat()];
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

// ---------------- Lời bình luận (câu hỏi ở footballQuiz.ts) ----------------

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

export const footballVoiceLines = () => [...Object.values(FOOTBALL_LINES), ...quizVoiceLines()];
