import type { CostumeSet, PetAccessory, Sticker } from '../types';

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
  { id: 'body', label: 'Quần áo', emoji: '👕' },
  { id: 'hand', label: 'Đồ chơi', emoji: '⚽' },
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
  { id: 'sportband', emoji: '🎽', label: 'Băng đô thể thao', cost: 5, slot: 'hat', drawn: true },
  { id: 'flowercrown', emoji: '🌸', label: 'Vòng hoa', cost: 8, slot: 'hat', drawn: true },
  { id: 'nonla', emoji: '👒', label: 'Nón lá', cost: 8, slot: 'hat', drawn: true },
  { id: 'doctorcap', emoji: '🩺', label: 'Mũ bác sĩ', cost: 9, slot: 'hat', drawn: true },
  { id: 'ninjaband', emoji: '🥷', label: 'Băng đô ninja', cost: 10, slot: 'hat', drawn: true },
  { id: 'chefhat', emoji: '🧑‍🍳', label: 'Mũ đầu bếp', cost: 10, slot: 'hat', drawn: true },
  { id: 'santahat', emoji: '🎅', label: 'Mũ Nô-en', cost: 11, slot: 'hat', drawn: true },
  { id: 'headphones', emoji: '🎧', label: 'Tai nghe', cost: 12, slot: 'hat', drawn: true },
  { id: 'firehelmet', emoji: '⛑️', label: 'Mũ lính cứu hoả', cost: 13, slot: 'hat', drawn: true },
  { id: 'piratehat', emoji: '🏴‍☠️', label: 'Mũ cướp biển', cost: 14, slot: 'hat', drawn: true },
  { id: 'wizardhat', emoji: '🧙', label: 'Mũ phù thuỷ', cost: 15, slot: 'hat', drawn: true },
  { id: 'spacehelmet', emoji: '🧑‍🚀', label: 'Mũ phi hành gia', cost: 17, slot: 'hat', drawn: true },
  { id: 'tiara', emoji: '👑', label: 'Vương miện công chúa', cost: 18, slot: 'hat', drawn: true },

  // --- Mắt kính ---
  { id: 'glasses', emoji: '🕶️', label: 'Kính râm', cost: 6, slot: 'face' },
  { id: 'nerd', emoji: '👓', label: 'Kính cận', cost: 6, slot: 'face' },
  { id: 'goggles', emoji: '🥽', label: 'Kính bơi', cost: 8, slot: 'face' },
  { id: 'monocle', emoji: '🧐', label: 'Kính một mắt', cost: 14, slot: 'face' },
  { id: 'eyepatch', emoji: '🏴‍☠️', label: 'Bịt mắt cướp biển', cost: 6, slot: 'face', drawn: true },
  { id: 'heromask', emoji: '🦸', label: 'Mặt nạ siêu nhân', cost: 9, slot: 'face', drawn: true },
  { id: 'starglasses', emoji: '🤩', label: 'Kính ngôi sao', cost: 10, slot: 'face', drawn: true },

  // --- Vòng cổ ---
  { id: 'bowtie', emoji: '🎀', label: 'Nơ cổ', cost: 5, slot: 'neck' },
  { id: 'bell', emoji: '🔔', label: 'Chuông nhỏ', cost: 6, slot: 'neck' },
  { id: 'scarf', emoji: '🧣', label: 'Khăn quàng', cost: 8, slot: 'neck' },
  { id: 'medal', emoji: '🏅', label: 'Huy chương', cost: 15, slot: 'neck' },
  { id: 'beads', emoji: '📿', label: 'Vòng hạt', cost: 10, slot: 'neck' },
  { id: 'bandana', emoji: '🟥', label: 'Khăn cao bồi', cost: 6, slot: 'neck', drawn: true },
  { id: 'stethoscope', emoji: '🩺', label: 'Ống nghe', cost: 9, slot: 'neck', drawn: true },
  { id: 'pearls', emoji: '📿', label: 'Vòng ngọc trai', cost: 12, slot: 'neck', drawn: true },

  // --- Quần áo ---
  { id: 'basketjersey', emoji: '🎽', label: 'Áo bóng rổ', cost: 10, slot: 'body', drawn: true },
  { id: 'jersey', emoji: '👕', label: 'Áo cầu thủ số 10', cost: 12, slot: 'body', drawn: true },
  { id: 'cowboyvest', emoji: '🦺', label: 'Áo cao bồi', cost: 12, slot: 'body', drawn: true },
  { id: 'chefcoat', emoji: '🥼', label: 'Áo đầu bếp', cost: 12, slot: 'body', drawn: true },
  { id: 'pirateshirt', emoji: '👕', label: 'Áo cướp biển', cost: 13, slot: 'body', drawn: true },
  { id: 'doctorcoat', emoji: '🥼', label: 'Áo bác sĩ', cost: 13, slot: 'body', drawn: true },
  { id: 'ninjasuit', emoji: '🥋', label: 'Áo ninja', cost: 14, slot: 'body', drawn: true },
  { id: 'firejacket', emoji: '🧥', label: 'Áo lính cứu hoả', cost: 15, slot: 'body', drawn: true },
  { id: 'santasuit', emoji: '🎅', label: 'Áo Nô-en', cost: 15, slot: 'body', drawn: true },
  { id: 'aodaidress', emoji: '👘', label: 'Áo dài hoa mai', cost: 16, slot: 'body', drawn: true },
  { id: 'rockjacket', emoji: '🧥', label: 'Áo ca sĩ', cost: 17, slot: 'body', drawn: true },
  { id: 'wizardrobe', emoji: '🧙', label: 'Áo phù thuỷ', cost: 18, slot: 'body', drawn: true },
  { id: 'herosuit', emoji: '🦸', label: 'Áo siêu nhân', cost: 18, slot: 'body', drawn: true },
  { id: 'mermaiddress', emoji: '🧜‍♀️', label: 'Váy tiên cá', cost: 20, slot: 'body', drawn: true },
  { id: 'spacesuit', emoji: '🧑‍🚀', label: 'Áo phi hành gia', cost: 22, slot: 'body', drawn: true },
  { id: 'princessdress', emoji: '👗', label: 'Váy công chúa', cost: 25, slot: 'body', drawn: true },

  // --- Đồ chơi để cạnh thú ---
  { id: 'balloon', emoji: '🎈', label: 'Bóng bay', cost: 4, slot: 'hand' },
  { id: 'football', emoji: '⚽', label: 'Quả bóng đá', cost: 6, slot: 'hand' },
  { id: 'basketball', emoji: '🏀', label: 'Quả bóng rổ', cost: 6, slot: 'hand' },
  { id: 'shell', emoji: '🐚', label: 'Vỏ ốc biển', cost: 6, slot: 'hand' },
  { id: 'scroll', emoji: '📜', label: 'Bí kíp ninja', cost: 7, slot: 'hand' },
  { id: 'pan', emoji: '🍳', label: 'Chảo trứng', cost: 7, slot: 'hand' },
  { id: 'flowers', emoji: '💐', label: 'Bó hoa', cost: 7, slot: 'hand' },
  { id: 'teddy', emoji: '🧸', label: 'Gấu bông', cost: 8, slot: 'hand' },
  { id: 'lantern', emoji: '🏮', label: 'Đèn lồng', cost: 8, slot: 'hand' },
  { id: 'extinguisher', emoji: '🧯', label: 'Bình cứu hoả', cost: 8, slot: 'hand' },
  { id: 'horsey', emoji: '🐴', label: 'Ngựa con', cost: 9, slot: 'hand' },
  { id: 'gift', emoji: '🎁', label: 'Hộp quà', cost: 9, slot: 'hand' },
  { id: 'mic', emoji: '🎤', label: 'Micro', cost: 9, slot: 'hand' },
  { id: 'shield', emoji: '🛡️', label: 'Khiên siêu nhân', cost: 10, slot: 'hand' },
  { id: 'parrot', emoji: '🦜', label: 'Chú vẹt', cost: 12, slot: 'hand' },
  { id: 'crystal', emoji: '🔮', label: 'Quả cầu phép', cost: 12, slot: 'hand' },
  { id: 'wand', emoji: '🪄', label: 'Đũa thần', cost: 13, slot: 'hand', drawn: true },
  { id: 'guitar', emoji: '🎸', label: 'Đàn ghi-ta', cost: 14, slot: 'hand' },
  { id: 'planet', emoji: '🪐', label: 'Hành tinh', cost: 14, slot: 'hand' },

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

/** Bộ hoá trang. Có thể dùng lại món lẻ đã có (huy chương, áo choàng…). */
export const COSTUME_SETS: CostumeSet[] = [
  { id: 'princess', emoji: '👸', label: 'Công chúa', items: ['tiara', 'princessdress', 'pearls', 'wand'] },
  { id: 'football', emoji: '⚽', label: 'Cầu thủ', items: ['sportband', 'jersey', 'football'] },
  { id: 'hero', emoji: '🦸', label: 'Siêu nhân', items: ['heromask', 'herosuit', 'cape', 'shield'] },
  { id: 'astronaut', emoji: '🧑‍🚀', label: 'Phi hành gia', items: ['spacehelmet', 'spacesuit', 'jetpack', 'planet'] },
  { id: 'mermaid', emoji: '🧜‍♀️', label: 'Tiên cá', items: ['flowercrown', 'mermaiddress', 'beads', 'shell'] },
  { id: 'pirate', emoji: '🏴‍☠️', label: 'Cướp biển', items: ['piratehat', 'eyepatch', 'pirateshirt', 'parrot'] },
  { id: 'doctor', emoji: '🩺', label: 'Bác sĩ', items: ['doctorcap', 'doctorcoat', 'stethoscope', 'teddy'] },
  { id: 'firefighter', emoji: '🚒', label: 'Cứu hoả', items: ['firehelmet', 'firejacket', 'extinguisher'] },
  { id: 'chef', emoji: '🧑‍🍳', label: 'Đầu bếp', items: ['chefhat', 'chefcoat', 'pan'] },
  { id: 'singer', emoji: '🎤', label: 'Ca sĩ', items: ['headphones', 'starglasses', 'rockjacket', 'guitar'] },
  { id: 'ninja', emoji: '🥷', label: 'Ninja', items: ['ninjaband', 'ninjasuit', 'scroll'] },
  { id: 'wizard', emoji: '🧙', label: 'Phù thuỷ', items: ['wizardhat', 'wizardrobe', 'crystal'] },
  { id: 'basketball', emoji: '🏀', label: 'Bóng rổ', items: ['sportband', 'basketjersey', 'basketball'] },
  { id: 'cowboy', emoji: '🤠', label: 'Cao bồi', items: ['cowboy', 'cowboyvest', 'bandana', 'horsey'] },
  { id: 'aodai', emoji: '🏮', label: 'Áo dài Tết', items: ['nonla', 'aodaidress', 'lantern'] },
  { id: 'santa', emoji: '🎅', label: 'Ông già Nô-en', items: ['santahat', 'santasuit', 'gift'] },
];

export const pets = ['🐶', '🐱', '🐼', '🐸', '🐥', '🦄'];
export const avatars = ['🦊', '🐨', '🐯', '🐥', '🐬', '🦁', '🐵', '🐰'];
