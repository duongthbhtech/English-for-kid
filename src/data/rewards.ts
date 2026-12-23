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

export const accessories: PetAccessory[] = [
  { id: 'cap', emoji: '🧢', label: 'Mũ lưỡi trai', cost: 4, slot: 'hat' },
  { id: 'tophat', emoji: '🎩', label: 'Mũ phù thuỷ', cost: 9, slot: 'hat' },
  { id: 'party', emoji: '🥳', label: 'Mũ sinh nhật', cost: 12, slot: 'hat' },
  { id: 'glasses', emoji: '🕶️', label: 'Kính râm', cost: 6, slot: 'face' },
  { id: 'bowtie', emoji: '🎀', label: 'Nơ xinh', cost: 5, slot: 'face' },
  { id: 'bone', emoji: '🦴', label: 'Khúc xương', cost: 3, slot: 'food' },
  { id: 'carrot', emoji: '🥕', label: 'Củ cà rốt', cost: 3, slot: 'food' },
  { id: 'cupcake', emoji: '🧁', label: 'Bánh cupcake', cost: 7, slot: 'food' },
];

export const pets = ['🐶', '🐱', '🐼', '🐸', '🐥', '🦄'];
export const avatars = ['🦊', '🐨', '🐯', '🐥', '🐬', '🦁', '🐵', '🐰'];
