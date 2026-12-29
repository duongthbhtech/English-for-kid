import type { PetDecor } from '../types';
import type { RoomId } from './pet';

/**
 * Đồ trang trí nhà. Khác với PET_ITEMS (đồ để thú chơi), mấy món này được BÀY trong phòng.
 *
 * Mỗi phòng có một số chỗ bày; mỗi chỗ một món, bày món mới thì món cũ cất đi chứ không mất.
 * Món không ghi `room` thì mua một lần, bày được ở mọi phòng trong nhà (trừ sân chơi).
 * Hình vẽ ở components/pet/petDecorArt.tsx, tra theo `id`.
 */
export type HomeRoom = Exclude<RoomId, 'incubator'>;
export type DecorSlot = 'wall' | 'floor' | 'window' | 'art' | 'left' | 'right' | 'rug' | 'lamp';

export interface DecorItem {
  id: string;
  slot: DecorSlot;
  room?: HomeRoom;
  word: string;
  meaningVi: string;
  cost: number;
  say: string;
  sayVi: string;
}

export const HOME_ROOMS: HomeRoom[] = ['bedroom', 'bathroom', 'kitchen', 'toilet', 'playground'];

export const DECOR: DecorItem[] = [
  /* ---- phòng ngủ ---- */
  { id: 'bed', room: 'bedroom', slot: 'left', word: 'bed', meaningVi: 'cái giường', cost: 14, say: 'This is my bed. It is soft and warm.', sayVi: 'Đây là giường của tớ. Nó mềm và ấm.' },
  { id: 'wardrobe', room: 'bedroom', slot: 'right', word: 'wardrobe', meaningVi: 'tủ quần áo', cost: 12, say: 'My clothes are in the wardrobe.', sayVi: 'Quần áo của tớ ở trong tủ.' },
  { id: 'bookshelf', room: 'bedroom', slot: 'right', word: 'bookshelf', meaningVi: 'giá sách', cost: 10, say: 'There are many books on the bookshelf.', sayVi: 'Trên giá có nhiều sách lắm.' },
  { id: 'picture', room: 'bedroom', slot: 'art', word: 'picture', meaningVi: 'bức tranh', cost: 6, say: 'There is a picture on the wall.', sayVi: 'Có một bức tranh trên tường.' },
  /* ---- nhà tắm ---- */
  { id: 'bathtub', room: 'bathroom', slot: 'left', word: 'bathtub', meaningVi: 'bồn tắm', cost: 14, say: 'The bathtub is full of bubbles.', sayVi: 'Bồn tắm đầy bong bóng.' },
  { id: 'washer', room: 'bathroom', slot: 'right', word: 'washing machine', meaningVi: 'máy giặt', cost: 12, say: 'The washing machine washes my clothes.', sayVi: 'Máy giặt giặt quần áo cho tớ.' },
  { id: 'mirror', room: 'bathroom', slot: 'art', word: 'mirror', meaningVi: 'cái gương', cost: 7, say: 'I look in the mirror. Hello, me!', sayVi: 'Tớ soi gương. Chào tớ nhé!' },
  /* ---- bếp ---- */
  { id: 'fridge', room: 'kitchen', slot: 'left', word: 'fridge', meaningVi: 'tủ lạnh', cost: 14, say: 'The milk is in the fridge.', sayVi: 'Sữa ở trong tủ lạnh.' },
  { id: 'oven', room: 'kitchen', slot: 'right', word: 'oven', meaningVi: 'lò nướng', cost: 14, say: 'The cake is in the oven. Be careful, it is hot!', sayVi: 'Bánh ở trong lò. Cẩn thận, nóng đấy!' },
  { id: 'clock', room: 'kitchen', slot: 'art', word: 'clock', meaningVi: 'đồng hồ', cost: 6, say: 'Look at the clock. It is time for lunch!', sayVi: 'Nhìn đồng hồ kìa. Đến giờ ăn trưa rồi!' },
  /* ---- vệ sinh ---- */
  { id: 'cupboard', room: 'toilet', slot: 'left', word: 'cupboard', meaningVi: 'tủ đựng đồ', cost: 9, say: 'The paper is on the cupboard.', sayVi: 'Giấy để ở trên tủ.' },
  { id: 'plant', room: 'toilet', slot: 'right', word: 'plant', meaningVi: 'cây cảnh', cost: 7, say: 'I water my plant every day.', sayVi: 'Ngày nào tớ cũng tưới cây.' },
  { id: 'towel', room: 'toilet', slot: 'art', word: 'towel', meaningVi: 'khăn mặt', cost: 5, say: 'I dry my hands with a towel.', sayVi: 'Tớ lau tay bằng khăn.' },
  /* ---- sân chơi ---- */
  { id: 'tree', room: 'playground', slot: 'left', word: 'apple tree', meaningVi: 'cây táo', cost: 10, say: 'There are red apples on the apple tree.', sayVi: 'Trên cây táo có những quả táo đỏ.' },
  { id: 'fountain', room: 'playground', slot: 'left', word: 'fountain', meaningVi: 'đài phun nước', cost: 14, say: 'Look at the fountain. Splash, splash!', sayVi: 'Nhìn đài phun nước kìa. Tí tách!' },
  { id: 'tent', room: 'playground', slot: 'right', word: 'tent', meaningVi: 'cái lều', cost: 12, say: 'We can play in the tent.', sayVi: 'Mình chơi trong lều nhé.' },
  { id: 'fence', room: 'playground', slot: 'floor', word: 'fence', meaningVi: 'hàng rào', cost: 7, say: 'There is a white fence around the garden.', sayVi: 'Có hàng rào trắng quanh vườn.' },
  { id: 'rainbow', room: 'playground', slot: 'art', word: 'rainbow', meaningVi: 'cầu vồng', cost: 9, say: 'I can see a rainbow in the sky.', sayVi: 'Tớ thấy cầu vồng trên trời.' },
  /* ---- mọi phòng trong nhà ---- */
  { id: 'wp-stars', slot: 'wall', word: 'star wallpaper', meaningVi: 'giấy dán tường ngôi sao', cost: 9, say: 'There are yellow stars on the wall.', sayVi: 'Trên tường có những ngôi sao vàng.' },
  { id: 'wp-stripes', slot: 'wall', word: 'striped wallpaper', meaningVi: 'giấy dán tường kẻ sọc', cost: 8, say: 'The wall is pink and white.', sayVi: 'Bức tường màu hồng và trắng.' },
  { id: 'wp-flowers', slot: 'wall', word: 'flower wallpaper', meaningVi: 'giấy dán tường hoa', cost: 9, say: 'There are pretty flowers on the wall.', sayVi: 'Trên tường có những bông hoa xinh.' },
  { id: 'fl-wood', slot: 'floor', word: 'wooden floor', meaningVi: 'sàn gỗ', cost: 8, say: 'The floor is made of wood.', sayVi: 'Sàn nhà làm bằng gỗ.' },
  { id: 'fl-tiles', slot: 'floor', word: 'tiles', meaningVi: 'gạch lát sàn', cost: 8, say: 'The tiles are blue and white.', sayVi: 'Gạch lát màu xanh và trắng.' },
  { id: 'curtains', slot: 'window', word: 'curtains', meaningVi: 'rèm cửa', cost: 7, say: 'Open the curtains. Good morning, sun!', sayVi: 'Mở rèm ra nào. Chào buổi sáng, mặt trời!' },
  { id: 'rug-round', slot: 'rug', word: 'round rug', meaningVi: 'thảm tròn', cost: 6, say: 'I sit on the round rug.', sayVi: 'Tớ ngồi trên tấm thảm tròn.' },
  { id: 'rug-rainbow', slot: 'rug', word: 'rainbow rug', meaningVi: 'thảm cầu vồng', cost: 9, say: 'My rug has many colors.', sayVi: 'Tấm thảm của tớ có nhiều màu.' },
  { id: 'lamp', slot: 'lamp', word: 'lamp', meaningVi: 'đèn trần', cost: 7, say: 'Turn on the lamp, please.', sayVi: 'Bật đèn lên giúp tớ nhé.' },
  { id: 'chandelier', slot: 'lamp', word: 'chandelier', meaningVi: 'đèn chùm', cost: 15, say: 'Wow! It looks like a castle.', sayVi: 'Oa! Trông như lâu đài ấy.' },
];

export type RoomDecor = Partial<Record<DecorSlot, string | null>>;

export const decorOf = (id: string) => DECOR.find((d) => d.id === id);

/** Món nào bày được ở phòng này: đồ riêng của phòng, cộng đồ chung nếu là phòng trong nhà. */
export function decorFor(room: HomeRoom): { own: DecorItem[]; shared: DecorItem[] } {
  return {
    own: DECOR.filter((d) => d.room === room),
    shared: room === 'playground' ? [] : DECOR.filter((d) => !d.room),
  };
}

/** Bày một món vào phòng; đang bày rồi thì cất đi. `null` nghĩa là bé chủ động cất. */
export function toggleDecor(decor: PetDecor, room: HomeRoom, item: DecorItem): PetDecor {
  const here = decor.placed[room] ?? {};
  return {
    ...decor,
    placed: { ...decor.placed, [room]: { ...here, [item.slot]: here[item.slot] === item.id ? null : item.id } },
  };
}
