import type { PetSpecies, PetState } from '../types';

export const PET_SPECIES: PetSpecies[] = [
  { id: 'dog', nameVi: 'Cún', stages: ['🥚', '🐶', '🐕', '🐕‍🦺'], sound: 'Woof woof!' },
  { id: 'cat', nameVi: 'Mèo', stages: ['🥚', '🐱', '🐈', '🐈‍⬛'], sound: 'Meow!' },
  { id: 'panda', nameVi: 'Gấu trúc', stages: ['🥚', '🐼', '🐻', '🐻‍❄️'], sound: 'I love bamboo!' },
  { id: 'frog', nameVi: 'Ếch', stages: ['🥚', '🐸', '🐊', '🦖'], sound: 'Ribbit!' },
  { id: 'chick', nameVi: 'Gà con', stages: ['🥚', '🐥', '🐔', '🦅'], sound: 'Cheep cheep!' },
  { id: 'unicorn', nameVi: 'Kỳ lân', stages: ['🥚', '🦄', '🐴', '🐲'], sound: 'Magic time!' },
];

/** Tên từng giai đoạn, hiện cho bé thấy thú đang lớn tới đâu. */
export const STAGE_NAMES = ['Trứng', 'Sơ sinh', 'Nhỡ', 'Trưởng thành'] as const;

/** Mốc điểm chăm sóc để lên giai đoạn. */
export const STAGE_THRESHOLDS = [0, 25, 80, 200] as const;

/**
 * Hao hụt mỗi GIỜ thực tế. Cố ý chậm và nhẹ: bé đi học cả ngày về vẫn thấy thú
 * ổn, và thú KHÔNG BAO GIỜ chết — tệ nhất chỉ buồn và nhắc bé chăm sóc.
 */
export const DECAY_PER_HOUR = {
  hunger: 6,
  clean: 4,
  happy: 5,
  energy: 7,
  bladder: 9,
} as const;

/* ------------------------- Giai đoạn trứng ------------------------- */

/** Điểm chăm sóc cần có để trứng nở (trùng mốc giai đoạn 1). */
export const HATCH_AT = STAGE_THRESHOLDS[1];

/** Mỗi lần ủ cộng bấy nhiêu điểm chăm sóc. */
export const INCUBATE_POINTS = 3;

/**
 * Phải chờ bấy nhiêu giây giữa hai lần ủ.
 *
 * Có thời gian chờ để việc ấp ra việc ấp: bấm liên tục không nở ngay được.
 * 60 giây × ~9 lần ≈ 9 phút — đủ để bé cảm nhận "đang ấp" mà vẫn nở trong
 * một buổi chơi, không phải chờ sang hôm sau.
 */
export const INCUBATE_COOLDOWN_SEC = 60;

/** Trứng nguội dần nếu bỏ quên. */
export const WARMTH_DECAY_PER_HOUR = 20;

export interface PetAction {
  id: string;
  label: string;
  emoji: string;
  room: 'incubator' | 'kitchen' | 'bathroom' | 'toilet' | 'bedroom' | 'playground';
  /** Câu tiếng Anh thú cưng/app nói khi làm hành động này. */
  say: string;
  sayVi: string;
  effects: Partial<Record<keyof typeof DECAY_PER_HOUR, number>>;
  carePoints: number;
}

export const PET_ACTIONS: PetAction[] = [
  {
    id: 'incubate', label: 'Ủ ấm cho trứng', emoji: '🔥', room: 'incubator',
    say: 'Keep me warm, please. I am almost ready!', sayVi: 'Ủ ấm cho tớ nhé. Tớ sắp nở rồi!',
    effects: {}, carePoints: INCUBATE_POINTS,
  },
  {
    id: 'bath', label: 'Tắm cho bé', emoji: '🛁', room: 'bathroom',
    say: 'Time for a bath! Now I am clean.', sayVi: 'Đến giờ tắm rồi! Giờ tớ sạch sẽ.',
    effects: { clean: 100, happy: 5 }, carePoints: 3,
  },
  {
    id: 'toilet', label: 'Đi vệ sinh', emoji: '🚽', room: 'toilet',
    say: 'I need the toilet. Thank you!', sayVi: 'Tớ muốn đi vệ sinh. Cảm ơn bạn!',
    effects: { bladder: 100, happy: 3 }, carePoints: 2,
  },
  {
    id: 'sleep', label: 'Đi ngủ', emoji: '🛏️', room: 'bedroom',
    say: 'Good night. See you tomorrow!', sayVi: 'Chúc ngủ ngon. Hẹn gặp lại ngày mai!',
    effects: { energy: 100, happy: 4 }, carePoints: 2,
  },
  {
    id: 'play', label: 'Chơi cùng', emoji: '🎪', room: 'playground',
    say: 'Let us play together! This is fun.', sayVi: 'Mình chơi cùng nhau nào! Vui quá.',
    effects: { happy: 25, energy: -15, hunger: -8 }, carePoints: 4,
  },
];

export const ROOMS = [
  { id: 'incubator', label: 'Phòng ấp', emoji: '🪺', bg: 'from-orange-200 to-amber-300' },
  { id: 'kitchen', label: 'Bếp', emoji: '🍽️', bg: 'from-amber-200 to-orange-300' },
  { id: 'bathroom', label: 'Nhà tắm', emoji: '🛁', bg: 'from-sky-200 to-cyan-300' },
  { id: 'toilet', label: 'Vệ sinh', emoji: '🚽', bg: 'from-lime-200 to-emerald-300' },
  { id: 'bedroom', label: 'Phòng ngủ', emoji: '🛏️', bg: 'from-indigo-200 to-violet-300' },
  { id: 'playground', label: 'Sân chơi', emoji: '🎪', bg: 'from-rose-200 to-pink-300' },
] as const;

export type RoomId = (typeof ROOMS)[number]['id'];

/** Giá và độ no của một phần ăn, suy từ chính từ vựng chủ đề đồ ăn. */
export interface FoodItem {
  vocabId: string;
  word: string;
  meaningVi: string;
  emoji: string;
  sentence: string;
  cost: number;
  nutrition: number;
}

export const NEED_META: Record<keyof typeof DECAY_PER_HOUR, { label: string; emoji: string; low: string }> = {
  hunger: { label: 'No bụng', emoji: '🍖', low: 'Tớ đói rồi, cho tớ ăn nhé!' },
  clean: { label: 'Sạch sẽ', emoji: '🧼', low: 'Tớ bẩn quá, tắm giúp tớ với!' },
  happy: { label: 'Vui vẻ', emoji: '😊', low: 'Tớ buồn, chơi với tớ đi!' },
  energy: { label: 'Khoẻ', emoji: '⚡', low: 'Tớ buồn ngủ lắm rồi…' },
  bladder: { label: 'Nhẹ bụng', emoji: '🚽', low: 'Tớ muốn đi vệ sinh!' },
};

export function newPet(species = 'dog', name = 'Bông'): PetState {
  const now = new Date().toISOString();
  return {
    species, name, bornAt: now, carePoints: 0,
    hunger: 70, clean: 90, happy: 80, energy: 90, bladder: 90,
    warmth: 60,
    lastTick: now, food: {}, accessories: [],
  };
}

export function stageOf(carePoints: number): number {
  let stage = 0;
  STAGE_THRESHOLDS.forEach((t, i) => {
    if (carePoints >= t) stage = i;
  });
  return stage;
}

export function speciesOf(id: string): PetSpecies {
  return PET_SPECIES.find((s) => s.id === id) ?? PET_SPECIES[0];
}
