import type { PetAccessory, Sticker } from '../types';

export const stickers: Sticker[] = [
  { id: 'star', emoji: '🌟', label: 'Ngôi sao vàng', cost: 3 },
  { id: 'rainbow', emoji: '🌈', label: 'Cầu vồng', cost: 5 },
  { id: 'rocket', emoji: '🚀', label: 'Tên lửa', cost: 8 },
  { id: 'unicorn', emoji: '🦄', label: 'Kỳ lân', cost: 10 },
  { id: 'dino', emoji: '🦕', label: 'Khủng long', cost: 12 },
  { id: 'crown', emoji: '👑', label: 'Vương miện', cost: 15 },
  { id: 'dragon', emoji: '🐲', label: 'Rồng nhỏ', cost: 20 },
  { id: 'castle', emoji: '🏰', label: 'Lâu đài', cost: 25 },
];

/** Nhóm phụ kiện theo vị trí mặc. Không còn nhóm "thức ăn" — đồ ăn đã tách sang hệ riêng. */
export const ACCESSORY_SLOTS = [
  { id: 'hat', label: 'Mũ nón', emoji: '🎩' },
  { id: 'face', label: 'Mắt kính', emoji: '🕶️' },
  { id: 'neck', label: 'Vòng cổ', emoji: '🧣' },
  { id: 'back', label: 'Sau lưng', emoji: '🪽' },
  { id: 'aura', label: 'Hào quang', emoji: '✨' },
] as const;

export const accessories: PetAccessory[] = [
  // --- Mũ nón ---
  { id: 'cap', emoji: '🧢', label: 'Mũ lưỡi trai', cost: 4, slot: 'hat' },
  { id: 'bowhat', emoji: '🎀', label: 'Nơ cài đầu', cost: 5, slot: 'hat' },
  { id: 'sunhat', emoji: '👒', label: 'Mũ rộng vành', cost: 7, slot: 'hat' },
  { id: 'tophat', emoji: '🎩', label: 'Mũ quý ông', cost: 9, slot: 'hat' },
  { id: 'cowboy', emoji: '🤠', label: 'Mũ cao bồi', cost: 11, slot: 'hat' },
  { id: 'party', emoji: '🥳', label: 'Mũ sinh nhật', cost: 12, slot: 'hat' },
  { id: 'graduate', emoji: '🎓', label: 'Mũ tốt nghiệp', cost: 16, slot: 'hat' },
  { id: 'crown', emoji: '👑', label: 'Vương miện vàng', cost: 22, slot: 'hat' },

  // --- Mắt kính ---
  { id: 'glasses', emoji: '🕶️', label: 'Kính râm', cost: 6, slot: 'face' },
  { id: 'nerd', emoji: '👓', label: 'Kính cận', cost: 6, slot: 'face' },
  { id: 'goggles', emoji: '🥽', label: 'Kính bơi', cost: 8, slot: 'face' },
  { id: 'monocle', emoji: '🧐', label: 'Kính một mắt', cost: 14, slot: 'face' },

  // --- Vòng cổ ---
  { id: 'bowtie', emoji: '🎀', label: 'Nơ cổ', cost: 5, slot: 'neck' },
  { id: 'bell', emoji: '🔔', label: 'Chuông nhỏ', cost: 6, slot: 'neck' },
  { id: 'scarf', emoji: '🧣', label: 'Khăn quàng', cost: 8, slot: 'neck' },
  { id: 'medal', emoji: '🏅', label: 'Huy chương', cost: 15, slot: 'neck' },
  { id: 'beads', emoji: '📿', label: 'Vòng hạt', cost: 10, slot: 'neck' },

  // --- Sau lưng ---
  { id: 'backpack', emoji: '🎒', label: 'Ba lô nhỏ', cost: 7, slot: 'back' },
  { id: 'butterfly', emoji: '🦋', label: 'Cánh bướm', cost: 13, slot: 'back' },
  { id: 'wings', emoji: '🪽', label: 'Cánh thiên thần', cost: 18, slot: 'back' },
  { id: 'cape', emoji: '🦸', label: 'Áo choàng siêu nhân', cost: 20, slot: 'back' },
  { id: 'jetpack', emoji: '🚀', label: 'Động cơ phản lực', cost: 26, slot: 'back' },

  // --- Hào quang ---
  { id: 'sparkle', emoji: '✨', label: 'Lấp lánh', cost: 10, slot: 'aura' },
  { id: 'hearts', emoji: '💖', label: 'Tim bay', cost: 12, slot: 'aura' },
  { id: 'stars', emoji: '🌟', label: 'Sao vây quanh', cost: 17, slot: 'aura' },
  { id: 'rainbowaura', emoji: '🌈', label: 'Cầu vồng', cost: 24, slot: 'aura' },
  { id: 'fire', emoji: '🔥', label: 'Vầng lửa', cost: 30, slot: 'aura' },
];

export const pets = ['🐶', '🐱', '🐼', '🐸', '🐥', '🦄'];
export const avatars = ['🦊', '🐨', '🐯', '🐥', '🐬', '🦁', '🐵', '🐰'];
