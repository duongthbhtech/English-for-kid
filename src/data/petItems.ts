import type { PetAction, RoomId } from './pet';

/**
 * Đồ vật bé mua cho từng phòng. Mua một lần dùng mãi, cả đàn dùng chung.
 *
 * Mỗi món có hình và cảnh riêng ở components/pet/petItemScenes.tsx (tra theo `id`): thú
 * chơi với ĐÚNG món bé vừa bấm. Thêm món mới là thêm một object ở đây và một cảnh ở đó.
 */
export interface PetItem extends Pick<PetAction, 'say' | 'sayVi' | 'effects' | 'carePoints'> {
  id: string;
  room: Exclude<RoomId, 'incubator'>;
  word: string;
  meaningVi: string;
  cost: number;
  /** Chơi trong bóng tối (ngắm sao): phòng tắt đèn. */
  dark?: true;
}

export const PET_ITEMS: PetItem[] = [
  /* ---- sân chơi ---- */
  { id: 'drum', room: 'playground', word: 'drum', meaningVi: 'cái trống', cost: 8, carePoints: 4,
    say: 'I can play the drum. Boom, boom, boom!', sayVi: 'Tớ biết đánh trống. Bùm, bùm, bùm!',
    effects: { happy: 30, energy: -10, hunger: -6 } },
  { id: 'kite', room: 'playground', word: 'kite', meaningVi: 'con diều', cost: 8, carePoints: 4,
    say: 'Look at my kite! It can fly so high.', sayVi: 'Nhìn con diều của tớ này! Nó bay cao thật cao.',
    effects: { happy: 30, energy: -8, hunger: -6 } },
  { id: 'trampoline', room: 'playground', word: 'trampoline', meaningVi: 'bạt nhún', cost: 10, carePoints: 5,
    say: 'I can jump on the trampoline. Up, up, up!', sayVi: 'Tớ nhảy trên bạt nhún. Lên, lên, lên nào!',
    effects: { happy: 35, energy: -14, hunger: -8 } },
  { id: 'swing', room: 'playground', word: 'swing', meaningVi: 'xích đu', cost: 12, carePoints: 5,
    say: 'I love my swing. Push me, please!', sayVi: 'Tớ thích xích đu lắm. Đẩy tớ với nào!',
    effects: { happy: 35, energy: -8, hunger: -6 } },
  { id: 'skateboard', room: 'playground', word: 'skateboard', meaningVi: 'ván trượt', cost: 12, carePoints: 5,
    say: 'I can ride a skateboard. Watch me go!', sayVi: 'Tớ biết đi ván trượt. Nhìn tớ này!',
    effects: { happy: 35, energy: -12, hunger: -8 } },
  { id: 'slide', room: 'playground', word: 'slide', meaningVi: 'cầu trượt', cost: 15, carePoints: 6,
    say: 'I climb up the slide. Then I slide down!', sayVi: 'Tớ trèo lên cầu trượt. Rồi tớ trượt xuống!',
    effects: { happy: 40, energy: -12, hunger: -8 } },

  /* ---- nhà tắm ---- */
  { id: 'toothbrush', room: 'bathroom', word: 'toothbrush', meaningVi: 'bàn chải đánh răng', cost: 5, carePoints: 4,
    say: 'This is my toothbrush. I brush my teeth every day.', sayVi: 'Đây là bàn chải của tớ. Ngày nào tớ cũng đánh răng.',
    effects: { clean: 30, happy: 8 } },
  { id: 'bubbles', room: 'bathroom', word: 'bubbles', meaningVi: 'bong bóng xà phòng', cost: 6, carePoints: 4,
    say: 'I can blow big bubbles. Pop, pop, pop!', sayVi: 'Tớ thổi được bong bóng to. Bụp, bụp, bụp!',
    effects: { clean: 10, happy: 25 } },
  { id: 'hairdryer', room: 'bathroom', word: 'hair dryer', meaningVi: 'máy sấy tóc', cost: 8, carePoints: 4,
    say: 'The hair dryer is warm. Now I am soft and dry.', sayVi: 'Máy sấy ấm quá. Giờ tớ vừa mềm vừa khô.',
    effects: { clean: 35, happy: 10 } },

  /* ---- vệ sinh ---- */
  { id: 'soap', room: 'toilet', word: 'soap', meaningVi: 'xà phòng', cost: 5, carePoints: 4,
    say: 'I wash my hands with soap. No more germs!', sayVi: 'Tớ rửa tay bằng xà phòng. Hết vi trùng rồi!',
    effects: { clean: 25, happy: 8 } },
  { id: 'flowers', room: 'toilet', word: 'flowers', meaningVi: 'những bông hoa', cost: 6, carePoints: 3,
    say: 'These flowers smell so nice. Thank you!', sayVi: 'Hoa thơm quá. Cảm ơn bạn!',
    effects: { happy: 22 } },

  /* ---- phòng ngủ ---- */
  { id: 'book', room: 'bedroom', word: 'storybook', meaningVi: 'sách truyện', cost: 6, carePoints: 4,
    say: 'Let us read a storybook. Once upon a time!', sayVi: 'Mình cùng đọc truyện nhé. Ngày xửa ngày xưa!',
    effects: { energy: 15, happy: 20 } },
  { id: 'teddy', room: 'bedroom', word: 'teddy bear', meaningVi: 'gấu bông', cost: 8, carePoints: 4,
    say: 'I hug my teddy bear. It is so soft!', sayVi: 'Tớ ôm gấu bông. Mềm ơi là mềm!',
    effects: { energy: 25, happy: 20 } },
  { id: 'telescope', room: 'bedroom', word: 'telescope', meaningVi: 'kính thiên văn', cost: 12, carePoints: 5, dark: true,
    say: 'I can see the stars with my telescope. Wow!', sayVi: 'Tớ ngắm sao bằng kính thiên văn. Oa!',
    effects: { energy: 5, happy: 30 } },

  /* ---- bếp ---- */
  { id: 'toaster', room: 'kitchen', word: 'toaster', meaningVi: 'máy nướng bánh mì', cost: 6, carePoints: 4,
    say: 'The toaster goes pop! The toast is ready.', sayVi: 'Máy nướng kêu "póc"! Bánh mì chín rồi.',
    effects: { hunger: 12, happy: 14 } },
  { id: 'pot', room: 'kitchen', word: 'pot', meaningVi: 'cái nồi', cost: 8, carePoints: 4,
    say: 'I cook soup in a big pot. It smells yummy!', sayVi: 'Tớ nấu súp trong cái nồi to. Thơm quá!',
    effects: { hunger: 18, happy: 14 } },
  { id: 'blender', room: 'kitchen', word: 'blender', meaningVi: 'máy xay sinh tố', cost: 10, carePoints: 5,
    say: 'I put fruit in the blender. Let us make a smoothie!', sayVi: 'Tớ cho trái cây vào máy xay. Mình làm sinh tố nhé!',
    effects: { hunger: 15, happy: 20 } },
];

export function itemOf(id: string | undefined): PetItem | undefined {
  return PET_ITEMS.find((i) => i.id === id);
}
