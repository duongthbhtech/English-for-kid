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
export type DecorSlot = 'wall' | 'floor' | 'window' | 'art' | 'left' | 'right' | 'rug' | 'lamp' | 'cornerL' | 'cornerR';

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
  { id: 'bunkbed', room: 'bedroom', slot: 'left', word: 'bunk bed', meaningVi: 'giường tầng', cost: 18, say: 'I sleep on the top of the bunk bed.', sayVi: 'Tớ ngủ ở tầng trên của giường tầng.' },
  { id: 'desk', room: 'bedroom', slot: 'right', word: 'desk', meaningVi: 'bàn học', cost: 12, say: 'I do my homework at my desk.', sayVi: 'Tớ làm bài tập ở bàn học.' },
  { id: 'map', room: 'bedroom', slot: 'art', word: 'map', meaningVi: 'bản đồ', cost: 7, say: 'This is a map of the world.', sayVi: 'Đây là bản đồ thế giới.' },
  { id: 'toybox', room: 'bedroom', slot: 'cornerL', word: 'toy box', meaningVi: 'hộp đồ chơi', cost: 8, say: 'I put my toys in the toy box.', sayVi: 'Tớ cất đồ chơi vào hộp.' },
  { id: 'globe', room: 'bedroom', slot: 'cornerR', word: 'globe', meaningVi: 'quả địa cầu', cost: 8, say: 'The globe is round, like the Earth.', sayVi: 'Quả địa cầu tròn như Trái Đất.' },
  /* ---- nhà tắm ---- */
  { id: 'bathtub', room: 'bathroom', slot: 'left', word: 'bathtub', meaningVi: 'bồn tắm', cost: 14, say: 'The bathtub is full of bubbles.', sayVi: 'Bồn tắm đầy bong bóng.' },
  { id: 'washer', room: 'bathroom', slot: 'right', word: 'washing machine', meaningVi: 'máy giặt', cost: 12, say: 'The washing machine washes my clothes.', sayVi: 'Máy giặt giặt quần áo cho tớ.' },
  { id: 'mirror', room: 'bathroom', slot: 'art', word: 'mirror', meaningVi: 'cái gương', cost: 7, say: 'I look in the mirror. Hello, me!', sayVi: 'Tớ soi gương. Chào tớ nhé!' },
  { id: 'shower', room: 'bathroom', slot: 'left', word: 'shower', meaningVi: 'buồng tắm vòi sen', cost: 14, say: 'I sing in the shower.', sayVi: 'Tớ hát khi tắm vòi sen.' },
  { id: 'sink', room: 'bathroom', slot: 'right', word: 'sink', meaningVi: 'bồn rửa mặt', cost: 10, say: 'I wash my face in the sink.', sayVi: 'Tớ rửa mặt ở bồn rửa.' },
  { id: 'shelf', room: 'bathroom', slot: 'art', word: 'shelf', meaningVi: 'cái kệ', cost: 7, say: 'The shampoo is on the shelf.', sayVi: 'Dầu gội ở trên kệ.' },
  { id: 'basket', room: 'bathroom', slot: 'cornerL', word: 'laundry basket', meaningVi: 'giỏ đựng quần áo', cost: 6, say: 'Put the dirty clothes in the laundry basket.', sayVi: 'Bỏ quần áo bẩn vào giỏ nhé.' },
  { id: 'duck', room: 'bathroom', slot: 'cornerR', word: 'rubber duck', meaningVi: 'vịt cao su', cost: 5, say: 'My rubber duck says quack!', sayVi: 'Vịt cao su của tớ kêu quạc!' },
  /* ---- bếp ---- */
  { id: 'fridge', room: 'kitchen', slot: 'left', word: 'fridge', meaningVi: 'tủ lạnh', cost: 14, say: 'The milk is in the fridge.', sayVi: 'Sữa ở trong tủ lạnh.' },
  { id: 'oven', room: 'kitchen', slot: 'right', word: 'oven', meaningVi: 'lò nướng', cost: 14, say: 'The cake is in the oven. Be careful, it is hot!', sayVi: 'Bánh ở trong lò. Cẩn thận, nóng đấy!' },
  { id: 'clock', room: 'kitchen', slot: 'art', word: 'clock', meaningVi: 'đồng hồ', cost: 6, say: 'Look at the clock. It is time for lunch!', sayVi: 'Nhìn đồng hồ kìa. Đến giờ ăn trưa rồi!' },
  { id: 'table', room: 'kitchen', slot: 'left', word: 'table', meaningVi: 'bàn ăn', cost: 12, say: 'There is a cake on the table.', sayVi: 'Có một cái bánh trên bàn.' },
  { id: 'microwave', room: 'kitchen', slot: 'right', word: 'microwave', meaningVi: 'lò vi sóng', cost: 11, say: 'The microwave makes my food warm.', sayVi: 'Lò vi sóng làm nóng đồ ăn cho tớ.' },
  { id: 'pans', room: 'kitchen', slot: 'art', word: 'pans', meaningVi: 'những cái chảo', cost: 7, say: 'Three pans are on the wall.', sayVi: 'Có ba cái chảo trên tường.' },
  { id: 'fruit', room: 'kitchen', slot: 'cornerL', word: 'fruit basket', meaningVi: 'giỏ trái cây', cost: 6, say: 'There are apples and bananas in the fruit basket.', sayVi: 'Trong giỏ có táo và chuối.' },
  { id: 'bin', room: 'kitchen', slot: 'cornerR', word: 'bin', meaningVi: 'thùng rác', cost: 5, say: 'Please put the rubbish in the bin.', sayVi: 'Bỏ rác vào thùng nhé.' },
  /* ---- vệ sinh ---- */
  { id: 'cupboard', room: 'toilet', slot: 'left', word: 'cupboard', meaningVi: 'tủ đựng đồ', cost: 9, say: 'The paper is on the cupboard.', sayVi: 'Giấy để ở trên tủ.' },
  { id: 'plant', room: 'toilet', slot: 'right', word: 'plant', meaningVi: 'cây cảnh', cost: 7, say: 'I water my plant every day.', sayVi: 'Ngày nào tớ cũng tưới cây.' },
  { id: 'towel', room: 'toilet', slot: 'art', word: 'towel', meaningVi: 'khăn mặt', cost: 5, say: 'I dry my hands with a towel.', sayVi: 'Tớ lau tay bằng khăn.' },
  { id: 'fishtank', room: 'toilet', slot: 'left', word: 'fish tank', meaningVi: 'bể cá', cost: 13, say: 'Two fish are swimming in the fish tank.', sayVi: 'Hai con cá đang bơi trong bể.' },
  { id: 'umbrella', room: 'toilet', slot: 'right', word: 'umbrella', meaningVi: 'cái ô', cost: 7, say: 'It is raining. Take your umbrella!', sayVi: 'Trời mưa rồi. Cầm ô đi nhé!' },
  { id: 'poster', room: 'toilet', slot: 'art', word: 'poster', meaningVi: 'áp phích', cost: 5, say: 'The poster says, wash your hands.', sayVi: 'Áp phích nhắc: hãy rửa tay.' },
  { id: 'stool', room: 'toilet', slot: 'cornerL', word: 'stool', meaningVi: 'ghế đẩu', cost: 5, say: 'I stand on the stool to reach the tap.', sayVi: 'Tớ đứng lên ghế để với tới vòi nước.' },
  { id: 'bucket', room: 'toilet', slot: 'cornerR', word: 'bucket', meaningVi: 'cái xô', cost: 5, say: 'The bucket is full of water.', sayVi: 'Cái xô đầy nước.' },
  /* ---- sân chơi ---- */
  { id: 'tree', room: 'playground', slot: 'left', word: 'apple tree', meaningVi: 'cây táo', cost: 10, say: 'There are red apples on the apple tree.', sayVi: 'Trên cây táo có những quả táo đỏ.' },
  { id: 'fountain', room: 'playground', slot: 'left', word: 'fountain', meaningVi: 'đài phun nước', cost: 14, say: 'Look at the fountain. Splash, splash!', sayVi: 'Nhìn đài phun nước kìa. Tí tách!' },
  { id: 'tent', room: 'playground', slot: 'right', word: 'tent', meaningVi: 'cái lều', cost: 12, say: 'We can play in the tent.', sayVi: 'Mình chơi trong lều nhé.' },
  { id: 'fence', room: 'playground', slot: 'floor', word: 'fence', meaningVi: 'hàng rào', cost: 7, say: 'There is a white fence around the garden.', sayVi: 'Có hàng rào trắng quanh vườn.' },
  { id: 'rainbow', room: 'playground', slot: 'art', word: 'rainbow', meaningVi: 'cầu vồng', cost: 9, say: 'I can see a rainbow in the sky.', sayVi: 'Tớ thấy cầu vồng trên trời.' },
  { id: 'snowman', room: 'playground', slot: 'left', word: 'snowman', meaningVi: 'người tuyết', cost: 9, say: 'Let us build a snowman!', sayVi: 'Mình cùng đắp người tuyết nào!' },
  { id: 'playhouse', room: 'playground', slot: 'right', word: 'playhouse', meaningVi: 'nhà đồ chơi', cost: 15, say: 'Knock, knock! Who is in the playhouse?', sayVi: 'Cốc, cốc! Ai ở trong nhà đồ chơi thế?' },
  { id: 'hedge', room: 'playground', slot: 'floor', word: 'hedge', meaningVi: 'hàng cây hoa', cost: 8, say: 'There are flowers on the green hedge.', sayVi: 'Trên hàng cây xanh có hoa.' },
  { id: 'balloon', room: 'playground', slot: 'art', word: 'hot air balloon', meaningVi: 'khinh khí cầu', cost: 10, say: 'The hot air balloon flies in the sky.', sayVi: 'Khinh khí cầu bay trên trời.' },
  { id: 'roses', room: 'playground', slot: 'cornerL', word: 'roses', meaningVi: 'hoa hồng', cost: 6, say: 'These red roses are beautiful.', sayVi: 'Những bông hồng đỏ này đẹp quá.' },
  { id: 'pond', room: 'playground', slot: 'cornerR', word: 'pond', meaningVi: 'cái ao', cost: 9, say: 'A white duck is swimming in the pond.', sayVi: 'Con vịt trắng đang bơi trong ao.' },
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
  { id: 'wp-clouds', slot: 'wall', word: 'cloud wallpaper', meaningVi: 'giấy dán tường đám mây', cost: 9, say: 'The wall looks like the sky.', sayVi: 'Bức tường trông như bầu trời.' },
  { id: 'wp-dots', slot: 'wall', word: 'dotted wallpaper', meaningVi: 'giấy dán tường chấm bi', cost: 8, say: 'There are colorful dots on the wall.', sayVi: 'Trên tường có những chấm nhiều màu.' },
  { id: 'fl-carpet', slot: 'floor', word: 'carpet', meaningVi: 'thảm trải sàn', cost: 8, say: 'The purple carpet is very soft.', sayVi: 'Thảm trải sàn màu tím rất mềm.' },
  { id: 'blinds', slot: 'window', word: 'blinds', meaningVi: 'mành cửa', cost: 7, say: 'Close the blinds, please.', sayVi: 'Kéo mành lại giúp tớ nhé.' },
  { id: 'rug-star', slot: 'rug', word: 'star rug', meaningVi: 'thảm ngôi sao', cost: 8, say: 'My rug is a big yellow star.', sayVi: 'Thảm của tớ là ngôi sao vàng to.' },
  { id: 'lantern', slot: 'lamp', word: 'lantern', meaningVi: 'đèn lồng', cost: 8, say: 'The red lantern is so pretty.', sayVi: 'Đèn lồng đỏ đẹp quá.' },
  { id: 'xmastree', slot: 'right', word: 'Christmas tree', meaningVi: 'cây thông Noel', cost: 15, say: 'Merry Christmas! Look at the star on the tree.', sayVi: 'Giáng sinh vui vẻ! Nhìn ngôi sao trên cây kìa.' },
  { id: 'robot', slot: 'cornerR', word: 'robot', meaningVi: 'rô-bốt', cost: 9, say: 'Hello, robot! Can you dance?', sayVi: 'Chào rô-bốt! Bạn biết nhảy không?' },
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

/**
 * Quà tặng sẵn cho mọi bé, bày luôn để phòng không trống trơn.
 *
 * Không ghi vào dữ liệu của bé mà chỉ tính lúc hiển thị: khi đồng bộ, máy đang dùng luôn thắng,
 * nên nếu ghi thì món quà ở một máy mới sẽ đè lên phòng bé đã bày ở máy cũ.
 */
export const STARTER_DECOR: Record<HomeRoom, RoomDecor> = {
  bedroom: { left: 'bed', rug: 'rug-round' },
  bathroom: { cornerR: 'duck' },
  kitchen: { left: 'table' },
  toilet: { right: 'plant' },
  playground: { left: 'tree' },
};

const STARTER_IDS = new Set(Object.values(STARTER_DECOR).flatMap((slots) => Object.values(slots)));

export const isGift = (id: string) => STARTER_IDS.has(id);

export const ownsDecor = (decor: PetDecor | undefined, id: string) => isGift(id) || !!decor?.owned.includes(id);

/** Những món đang bày trong phòng: bé đã đụng tới chỗ nào (kể cả cất đi) thì theo bé, còn lại là quà. */
export function shownDecor(decor: PetDecor | undefined, room: HomeRoom): RoomDecor {
  return { ...STARTER_DECOR[room], ...decor?.placed[room] };
}

/** Bày một món vào phòng; đang bày rồi thì cất đi. `null` nghĩa là bé chủ động cất. */
export function toggleDecor(decor: PetDecor, room: HomeRoom, item: DecorItem): PetDecor {
  const next = shownDecor(decor, room)[item.slot] === item.id ? null : item.id;
  return {
    ...decor,
    placed: { ...decor.placed, [room]: { ...decor.placed[room], [item.slot]: next } },
  };
}
