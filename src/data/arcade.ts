import type { ArcadeGameId, SkillLevel, VocabItem } from '../types';
import { topics } from './topics';

/**
 * Khu trò chơi: các game không gắn với đảo nào. Từ vựng chọn tay từ `topics` — chỉ lấy
 * những từ mà nhìn hình là biết ngay, và trong cùng một danh sách không có hai hình dễ nhầm.
 * Thêm từ hay đổi câu ở đây thì thu lại giọng (scripts/voice/README.md).
 */
export const ARCADE_GAMES: { id: ArcadeGameId; title: string; emoji: string; blurb: string; color: string }[] = [
  { id: 'catch', title: 'Hứng đồ', emoji: '🧺', blurb: 'Cùng thú cưng hứng đúng món', color: 'from-sky-500 to-blue-600' },
  { id: 'cafe', title: 'Quán ăn', emoji: '🍔', blurb: 'Nghe khách gọi rồi dọn món', color: 'from-orange-500 to-red-600' },
  { id: 'hide', title: 'Trốn tìm', emoji: '🔦', blurb: 'Soi đèn tìm bạn đang trốn', color: 'from-indigo-500 to-violet-700' },
  { id: 'sort', title: 'Dọn đồ', emoji: '📦', blurb: 'Kéo từng món vào đúng giỏ', color: 'from-emerald-600 to-green-700' },
  { id: 'shadow', title: 'Ghép bóng', emoji: '🧩', blurb: 'Kéo hình vào đúng cái bóng', color: 'from-fuchsia-500 to-purple-700' },
  { id: 'trace', title: 'Tập viết chữ', emoji: '✍️', blurb: 'Tô theo nét bằng ngón tay', color: 'from-pink-500 to-rose-600' },
];

const byWord = new Map(topics.flatMap((t) => t.vocab).map((v) => [v.word, v]));

export function vocab(word: string): VocabItem {
  const v = byWord.get(word);
  if (!v) throw new Error(`Khu trò chơi dùng từ không có trong topics: ${word}`);
  return v;
}

type ByLevel<T> = Record<SkillLevel, T>;

/** Chơi không phạt: sai nhiều chỉ bớt sao, luôn còn ít nhất một. */
export const starsForMistakes = (n: number) => (n <= 2 ? 3 : n <= 5 ? 2 : 1);

// ---------------- Hứng đồ ----------------

export const CATCH_WORDS: ByLevel<string[]> = {
  level1: ['cat', 'dog', 'bird', 'fish', 'pig', 'cow', 'duck', 'bee', 'frog', 'apple', 'banana', 'egg', 'cake', 'ball', 'car', 'kite'],
  level2: ['lion', 'bear', 'fox', 'owl', 'monkey', 'tiger', 'snake', 'turtle', 'pizza', 'burger', 'cookie', 'grapes', 'donut', 'robot', 'rocket', 'train'],
  level3: ['elephant', 'giraffe', 'crocodile', 'octopus', 'penguin', 'kangaroo', 'dolphin', 'butterfly', 'pineapple', 'watermelon', 'strawberry', 'mushroom', 'helicopter', 'telescope', 'umbrella', 'violin'],
};
export const catchLine = (word: string) => `Catch the ${word}!`;

// ---------------- Quán ăn ----------------

export interface Dish {
  word: string;
  plural: string;
}
const dish = (word: string, plural = `${word}s`): Dish => ({ word, plural });

export const CAFE: ByLevel<{ menu: Dish[]; kinds: number; max: number; customers: number }> = {
  level1: { menu: [dish('apple'), dish('banana'), dish('egg'), dish('carrot'), dish('cake'), dish('pear')], kinds: 1, max: 3, customers: 4 },
  level2: { menu: [dish('burger'), dish('donut'), dish('orange'), dish('tomato', 'tomatoes'), dish('lemon'), dish('cookie')], kinds: 2, max: 4, customers: 4 },
  level3: { menu: [dish('strawberry', 'strawberries'), dish('sandwich', 'sandwiches'), dish('cupcake'), dish('mushroom'), dish('potato', 'potatoes'), dish('dumpling')], kinds: 3, max: 5, customers: 4 },
};
export const NUMBERS = ['one', 'two', 'three', 'four', 'five'];
export const orderLine = (d: Dish, n: number) => {
  const line = `${NUMBERS[n - 1]} ${n === 1 ? d.word : d.plural}, please.`;
  return line[0].toUpperCase() + line.slice(1);
};
export const CUSTOMERS = ['🐻', '🐼', '🦊', '🐰', '🐯', '🐨', '🐸', '🦁'];

// ---------------- Trốn tìm ----------------

export const HIDE_ANIMALS: ByLevel<string[]> = {
  level1: ['cat', 'dog', 'rabbit', 'duck', 'frog'],
  level2: ['fox', 'owl', 'monkey', 'panda', 'turtle', 'lion'],
  level3: ['hedgehog', 'squirrel', 'penguin', 'raccoon', 'kangaroo', 'sloth', 'flamingo'],
};
export const HIDE_SPOTS = [
  { id: 'curtain', en: 'behind the curtain', vi: 'sau tấm rèm' },
  { id: 'shelf', en: 'on the shelf', vi: 'trên kệ' },
  { id: 'lamp', en: 'next to the lamp', vi: 'cạnh cây đèn' },
  { id: 'chair', en: 'on the chair', vi: 'trên ghế' },
  { id: 'bed', en: 'under the bed', vi: 'dưới gầm giường' },
  { id: 'table', en: 'under the table', vi: 'dưới gầm bàn' },
  { id: 'box', en: 'in the box', vi: 'trong hộp' },
] as const;
export type HideSpot = (typeof HIDE_SPOTS)[number];

export const whereLine = (word: string) => `Where is the ${word}?`;
export const whoLine = (spot: HideSpot) => `Who is ${spot.en}?`;
export const foundLine = (spot: HideSpot) => `It is ${spot.en}!`;

// ---------------- Dọn đồ ----------------

export interface SortGroup {
  id: string;
  en: string;
  vi: string;
  emoji: string;
  words: ByLevel<string[]>;
}
export const SORT_GROUPS: SortGroup[] = [
  {
    id: 'animals', en: 'Animals', vi: 'Con vật', emoji: '🐾',
    words: {
      level1: ['cat', 'dog', 'duck', 'pig', 'rabbit'],
      level2: ['lion', 'monkey', 'turtle', 'zebra', 'panda'],
      level3: ['elephant', 'kangaroo', 'penguin', 'squirrel', 'crocodile'],
    },
  },
  {
    id: 'food', en: 'Food', vi: 'Đồ ăn', emoji: '🍽️',
    words: {
      level1: ['apple', 'bread', 'egg', 'cheese', 'banana'],
      level2: ['pizza', 'burger', 'cookie', 'grapes', 'noodles'],
      level3: ['watermelon', 'sandwich', 'mushroom', 'cucumber', 'pineapple'],
    },
  },
  {
    id: 'go', en: 'Things that go', vi: 'Xe cộ', emoji: '🛣️',
    words: {
      level1: ['car', 'bus', 'bike', 'boat', 'truck'],
      level2: ['train', 'rocket', 'scooter', 'taxi', 'ship'],
      level3: ['helicopter', 'aeroplane', 'ambulance', 'tractor', 'motorbike'],
    },
  },
  {
    id: 'school', en: 'School things', vi: 'Đồ đi học', emoji: '🏫',
    words: {
      level1: ['book', 'pen', 'ruler', 'pencil', 'bag'],
      level2: ['scissors', 'crayon', 'notebook', 'ruler', 'pencil'],
      level3: ['textbook', 'dictionary', 'notebook', 'scissors', 'crayon'],
    },
  },
];
/** Số giỏ và số món mỗi giỏ. */
export const SORT_SIZE: ByLevel<{ groups: number; each: number }> = {
  level1: { groups: 2, each: 4 },
  level2: { groups: 3, each: 3 },
  level3: { groups: 4, each: 3 },
};

// ---------------- Ghép bóng ----------------

/** Chỉ những hình có dáng riêng: cái bóng của mặt mèo với mặt chó thì giống hệt nhau. */
export const SHADOW_WORDS: ByLevel<string[]> = {
  level1: ['fish', 'duck', 'sheep', 'crab', 'snail', 'apple', 'banana', 'carrot', 'car', 'bike', 'kite', 'key'],
  level2: ['snake', 'turtle', 'dinosaur', 'swan', 'camel', 'train', 'rocket', 'guitar', 'scissors', 'grapes', 'shark', 'burger'],
  level3: ['elephant', 'giraffe', 'octopus', 'kangaroo', 'squirrel', 'flamingo', 'lobster', 'butterfly', 'helicopter', 'telescope', 'pineapple', 'crocodile'],
};
export const SHADOW_SIZE: ByLevel<number> = { level1: 3, level2: 4, level3: 6 };
export const SHADOW_ROUNDS = 3;

// ---------------- Tập viết ----------------

export const LETTER_WORDS: Record<string, string> = {
  a: 'apple', b: 'ball', c: 'cat', d: 'dog', e: 'egg', f: 'fish', g: 'goat', h: 'horse', i: 'ice cream',
  j: 'juice', k: 'kite', l: 'lion', m: 'monkey', n: 'nose', o: 'orange', p: 'pig', q: 'question',
  r: 'rabbit', s: 'sun', t: 'tiger', u: 'umbrella', v: 'van', w: 'whale', x: 'box', y: 'yoyo', z: 'zebra',
};
export const letterLine = (letter: string) =>
  `${letter.toUpperCase()} is ${letter === 'x' ? 'in' : 'for'} ${LETTER_WORDS[letter]}.`;
export const TRACE_WORDS = ['cat', 'dog', 'pig', 'cow', 'hen', 'bee', 'fox', 'bus', 'car', 'egg', 'pen', 'box'];

/** Câu cố định, dùng chung cho cả khu. */
export const ARCADE_LINES = {
  hungry: 'I am hungry!',
  thanks: 'Yum! Thank you!',
  again: 'Listen again!',
  oops: 'Oops, try again!',
  sort: 'Where does it go?',
  shadow: 'Match the shadows!',
  trace: 'Trace the letter!',
  traceWord: 'Trace the word!',
};

/** Mọi câu khu này đọc mà nơi khác trong app chưa có. */
export function arcadeVoiceLines(): string[] {
  const all = <T,>(x: ByLevel<T[]>) => Object.values(x).flat();
  return [
    ...Object.values(ARCADE_LINES),
    ...all(CATCH_WORDS).map(catchLine),
    ...Object.values(CAFE).flatMap(({ menu, max }) =>
      menu.flatMap((d) => Array.from({ length: max }, (_, i) => orderLine(d, i + 1))),
    ),
    ...HIDE_SPOTS.flatMap((s) => [whoLine(s), foundLine(s)]),
    ...SORT_GROUPS.map((g) => `${g.en}.`),
    ...Object.keys(LETTER_WORDS).map(letterLine),
  ];
}
