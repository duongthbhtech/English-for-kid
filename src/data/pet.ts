import type { PetSpecies, PetState } from '../types';

/**
 * 10 loài để bé sưu tầm. Mỗi loài chỉ khai báo MÀU + vài đặc điểm (tai, đuôi, sừng…);
 * phần vẽ nằm ở petParts, nên thêm loài mới là thêm một object ở đây.
 *
 * `unlock` cố ý gắn vào việc học: muốn bế kỳ lân thì phải có sao, phải xong bài học.
 * 4 loài đầu mở sẵn để bé có bạn chơi ngay từ phút đầu.
 */
export const PET_SPECIES: PetSpecies[] = [
  {
    id: 'cat', nameVi: 'Mèo', nameEn: 'Kitten', sound: 'Meow! Play with me!',
    unlock: { kind: 'free' },
    art: { body: '#ffdfae', shade: '#eda95c', belly: '#fff8ec', ears: 'pointed', tail: 'long', whiskers: true, stripes: true, eggTint: '#fff3e0' },
  },
  {
    id: 'dog', nameVi: 'Cún', nameEn: 'Puppy', sound: 'Woof woof! I missed you!',
    unlock: { kind: 'free' },
    art: { body: '#fffdf0', shade: '#d8c6c4', belly: '#fffef8', ears: 'floppy', tail: 'curl', bow: '#ffffff', eggTint: '#fffbea' },
  },
  {
    id: 'bunny', nameVi: 'Thỏ', nameEn: 'Bunny', sound: 'I love carrots!',
    unlock: { kind: 'free' },
    art: { body: '#f3efff', shade: '#c9bdee', belly: '#ffffff', ears: 'long', tail: 'puff', bow: '#ffb3c8', eggTint: '#f3f0ff' },
  },
  {
    id: 'chick', nameVi: 'Gà con', nameEn: 'Chick', sound: 'Cheep cheep!',
    unlock: { kind: 'free' },
    art: { body: '#ffe58f', shade: '#f0b73c', belly: '#fff8dc', ears: 'none', tail: 'none', beak: true, tuft: true, eggTint: '#fff4cc' },
  },
  {
    id: 'panda', nameVi: 'Gấu trúc', nameEn: 'Panda', sound: 'I love bamboo!',
    unlock: { kind: 'stars', n: 20 },
    art: { body: '#ffffff', shade: '#54505f', belly: '#ffffff', limb: '#54505f', ears: 'round', tail: 'none', eyePatch: true, eggTint: '#f2f2f6' },
  },
  {
    id: 'fox', nameVi: 'Cáo', nameEn: 'Fox', sound: 'I am quick and clever!',
    unlock: { kind: 'lessons', n: 3 },
    art: { body: '#ffa764', shade: '#dd6a35', belly: '#fff6ec', ears: 'pointed', earInner: '#7a3b2e', tail: 'bushy', mask: 'cheeks', eggTint: '#ffe6d2' },
  },
  {
    id: 'frog', nameVi: 'Ếch', nameEn: 'Frog', sound: 'Ribbit! Jump with me!',
    unlock: { kind: 'exams', n: 2 },
    art: { body: '#a5e39a', shade: '#5fae5c', belly: '#f0fce9', ears: 'none', tail: 'none', bumps: true, noNose: true, eggTint: '#e4f7e0' },
  },
  {
    id: 'penguin', nameVi: 'Cánh cụt', nameEn: 'Penguin', sound: 'It is cold out here!',
    unlock: { kind: 'stars', n: 45 },
    art: { body: '#7386ad', shade: '#46536f', belly: '#ffffff', ears: 'none', tail: 'none', beak: true, mask: 'face', eggTint: '#e7ebf5' },
  },
  {
    id: 'dino', nameVi: 'Khủng long', nameEn: 'Dino', sound: 'Roar! I am a baby dino!',
    unlock: { kind: 'lessons', n: 6 },
    art: { body: '#9be3d3', shade: '#4fae9b', belly: '#f1fff9', ears: 'none', tail: 'long', ridge: true, noNose: true, eggTint: '#dff7f0' },
  },
  {
    id: 'unicorn', nameVi: 'Kỳ lân', nameEn: 'Unicorn', sound: 'Magic time! Sparkle sparkle!',
    unlock: { kind: 'stars', n: 80 },
    art: { body: '#fff3fb', shade: '#eab3da', belly: '#ffffff', ears: 'pointed', tail: 'long', horn: true, mane: '#c4a8ff', eggTint: '#ffeaf7' },
  },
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
 * 20 giây × ~9 lần ≈ 3 phút — đủ để bé cảm nhận "đang ấp" mà vẫn nở trong
 * một buổi chơi, không phải chờ sang hôm sau.
 */
export const INCUBATE_COOLDOWN_SEC = 20;

/** Trứng nguội dần nếu bỏ quên. */
export const WARMTH_DECAY_PER_HOUR = 60;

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

/* ------------------------- Thức ăn ------------------------- */

export const FOOD_CATEGORIES = [
  { id: 'treat', label: 'Đồ cho thú', emoji: '🦴' },
  { id: 'fruit', label: 'Trái cây', emoji: '🍎' },
  { id: 'main', label: 'Món chính', emoji: '🍚' },
  { id: 'sweet', label: 'Đồ ngọt', emoji: '🍰' },
  { id: 'drink', label: 'Đồ uống', emoji: '🥛' },
] as const;

export type FoodCategory = (typeof FOOD_CATEGORIES)[number]['id'];

/** Giá và độ no của một phần ăn. */
export interface FoodItem {
  vocabId: string;
  word: string;
  meaningVi: string;
  emoji: string;
  sentence: string;
  cost: number;
  nutrition: number;
  category: FoodCategory;
  /** Đồ chuyên cho thú thì thú thích hơn, vui thêm nhiều. */
  happyBonus: number;
}

/**
 * Xếp từ vựng chủ đề Food vào nhóm. Từ nào không có trong bảng này thì vào
 * "Món chính" — thêm từ mới ở trang quản trị vẫn mua được ngay.
 */
export const FOOD_CATEGORY_BY_ID: Record<string, FoodCategory> = {
  'fo-apple': 'fruit', 'fo-pear': 'fruit', 'fo-banana': 'fruit', 'fo-grapes': 'fruit',
  'fo-strawberry': 'fruit', 'fo-pineapple': 'fruit', 'fo-watermelon': 'fruit',
  'fo-blueberry': 'fruit', 'fo-tomato': 'fruit',
  'fo-milk': 'drink', 'fo-tea': 'drink', 'fo-water': 'drink', 'fo-yogurt': 'drink',
  'fo-cake': 'sweet', 'fo-candy': 'sweet', 'fo-pie': 'sweet', 'fo-jam': 'sweet',
  'fo-cookie': 'sweet', 'fo-honey': 'sweet', 'fo-chocolate': 'sweet',
  'fo-pancakes': 'sweet', 'fo-dessert': 'sweet',
};

/**
 * Đồ ăn dành riêng cho thú cưng — không nằm trong chủ đề từ vựng, nhưng vẫn là
 * từ tiếng Anh thật kèm nghĩa và câu ví dụ, nên mua đồ cho thú cũng là học từ.
 */
export const PET_TREATS: FoodItem[] = [
  { vocabId: 'treat-bone', word: 'bone', meaningVi: 'khúc xương', emoji: '🦴',
    sentence: 'My dog loves a big bone.', cost: 3, nutrition: 22, category: 'treat', happyBonus: 10 },
  { vocabId: 'treat-biscuit', word: 'biscuit', meaningVi: 'bánh quy giòn', emoji: '🍘',
    sentence: 'Here is a biscuit for you.', cost: 3, nutrition: 18, category: 'treat', happyBonus: 8 },
  { vocabId: 'treat-petfood', word: 'pet food', meaningVi: 'thức ăn cho thú', emoji: '🥫',
    sentence: 'I open a tin of pet food.', cost: 4, nutrition: 30, category: 'treat', happyBonus: 6 },
  { vocabId: 'treat-catnip', word: 'catnip', meaningVi: 'cỏ bạc hà mèo', emoji: '🌿',
    sentence: 'Cats go crazy for catnip.', cost: 5, nutrition: 12, category: 'treat', happyBonus: 16 },
  { vocabId: 'treat-bamboo', word: 'bamboo', meaningVi: 'măng tre', emoji: '🎋',
    sentence: 'The panda eats bamboo all day.', cost: 5, nutrition: 26, category: 'treat', happyBonus: 10 },
  { vocabId: 'treat-hay', word: 'hay', meaningVi: 'cỏ khô', emoji: '🌾',
    sentence: 'The horse is eating hay.', cost: 3, nutrition: 20, category: 'treat', happyBonus: 7 },
  { vocabId: 'treat-seeds', word: 'seeds', meaningVi: 'hạt', emoji: '🌰',
    sentence: 'Birds like to eat seeds.', cost: 3, nutrition: 16, category: 'treat', happyBonus: 8 },
  { vocabId: 'treat-worm', word: 'worm', meaningVi: 'con giun', emoji: '🪱',
    sentence: 'The early bird catches the worm.', cost: 2, nutrition: 14, category: 'treat', happyBonus: 9 },
  { vocabId: 'treat-icecream', word: 'ice cream', meaningVi: 'kem', emoji: '🍦',
    sentence: 'Just one spoon of ice cream!', cost: 6, nutrition: 15, category: 'treat', happyBonus: 20 },
  { vocabId: 'treat-birthday', word: 'birthday cake', meaningVi: 'bánh sinh nhật', emoji: '🎂',
    sentence: 'Happy birthday! Blow out the candles.', cost: 10, nutrition: 35, category: 'treat', happyBonus: 30 },
];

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
