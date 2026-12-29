/**
 * Tranh tô màu. Mỗi tranh vẽ trên khung 300×300, gồm nhiều mảnh; bé chạm vào mảnh nào
 * thì mảnh đó đổi màu. Mỗi mảnh thuộc một bộ phận có tên tiếng Anh, nên tô màu cũng là học từ.
 *
 * Thêm tranh mới: thêm một object vào `coloringPictures`. Mảnh viết sau nằm đè lên mảnh trước.
 * Câu mới (tên bộ phận, "Color the …") cần thu thêm giọng: xem scripts/voice/README.md.
 */

export interface PaintColor {
  id: string;
  en: string;
  vi: string;
  hex: string;
}

export const PAINTS: PaintColor[] = [
  { id: 'red', en: 'red', vi: 'màu đỏ', hex: '#ef4444' },
  { id: 'orange', en: 'orange', vi: 'màu cam', hex: '#fb923c' },
  { id: 'yellow', en: 'yellow', vi: 'màu vàng', hex: '#fde047' },
  { id: 'green', en: 'green', vi: 'màu xanh lá', hex: '#22a852' },
  { id: 'lightgreen', en: 'light green', vi: 'màu xanh lá nhạt', hex: '#a3e635' },
  { id: 'blue', en: 'blue', vi: 'màu xanh dương', hex: '#3b6fe0' },
  { id: 'lightblue', en: 'light blue', vi: 'màu xanh da trời', hex: '#93d8fb' },
  { id: 'purple', en: 'purple', vi: 'màu tím', hex: '#a566e8' },
  { id: 'pink', en: 'pink', vi: 'màu hồng', hex: '#ff8cc0' },
  { id: 'peach', en: 'peach', vi: 'màu da', hex: '#ffd9b8' },
  { id: 'brown', en: 'brown', vi: 'màu nâu', hex: '#a0643a' },
  { id: 'gold', en: 'gold', vi: 'màu vàng kim', hex: '#e8ac1f' },
  { id: 'gray', en: 'gray', vi: 'màu xám', hex: '#a3acb9' },
  { id: 'black', en: 'black', vi: 'màu đen', hex: '#41414f' },
  { id: 'white', en: 'white', vi: 'màu trắng', hex: '#ffffff' },
];

export interface ColoringPart {
  en: string;
  vi: string;
  /** Màu trong trò "Nghe rồi tô". */
  paint: string;
}

export interface ColoringPicture {
  id: string;
  en: string;
  vi: string;
  parts: Record<string, ColoringPart>;
  /** [bộ phận, hình]; vẽ lần lượt từ dưới lên. */
  pieces: [part: string, d: string][];
  /** Nét trang trí, không tô được. */
  ink?: string;
  /** Mắt, mũi: tô đặc sẵn. */
  dots?: string;
}

/* ---------------- dụng cụ vẽ ---------------- */

const oval = (x: number, y: number, rx: number, ry = rx) =>
  `M ${x - rx} ${y} a ${rx} ${ry} 0 1 0 ${rx * 2} 0 a ${rx} ${ry} 0 1 0 ${-rx * 2} 0 z`;
const rect = (x: number, y: number, w: number, h: number, r = 0) =>
  `M ${x + r} ${y} H ${x + w - r} Q ${x + w} ${y} ${x + w} ${y + r} V ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} H ${x + r} Q ${x} ${y + h} ${x} ${y + h - r} V ${y + r} Q ${x} ${y} ${x + r} ${y} z`;
const star = (x: number, y: number, r: number) =>
  `M ${Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const q = i % 2 ? r * 0.5 : r;
    return `${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`;
  }).join(' L ')} z`;
const heart = (x: number, y: number, r: number) =>
  `M ${x} ${y + r} C ${x - r * 1.8} ${y - r * 0.2} ${x - r * 0.8} ${y - r * 1.4} ${x} ${y - r * 0.4} C ${x + r * 0.8} ${y - r * 1.4} ${x + r * 1.8} ${y - r * 0.2} ${x} ${y + r} z`;
const cloud = (x: number, y: number) =>
  `M ${x} ${y} C ${x - 18} ${y - 2} ${x - 14} ${y - 27} ${x + 8} ${y - 24} C ${x + 12} ${y - 46} ${x + 44} ${y - 46} ${x + 48} ${y - 26} C ${x + 74} ${y - 28} ${x + 74} ${y - 2} ${x + 58} ${y} z`;

/** Lật sang nửa bên kia. Chỉ dùng với lệnh hoa M L C Q H V z. */
function flip(d: string): string {
  let cmd = '';
  let i = 0;
  return d.split(/\s+/).map((tok) => {
    if (/^[a-z]$/i.test(tok)) {
      cmd = tok;
      i = 0;
      return tok;
    }
    const isX = cmd === 'H' || (cmd !== 'V' && i++ % 2 === 0);
    return isX ? String(300 - Number(tok)) : tok;
  }).join(' ');
}
const both = (part: string, d: string): [string, string][] => [[part, d], [part, flip(d)]];

// Tràn ra ngoài khung để không lộ viền ở mép tranh.
const PAPER = rect(-10, -10, 320, 320);
const GRASS = 'M -10 262 Q 75 246 150 258 Q 225 268 310 250 V 310 H -10 z';

const SKY = { en: 'sky', vi: 'bầu trời', paint: 'lightblue' };
const GROUND = { en: 'grass', vi: 'bãi cỏ', paint: 'green' };
const SUN = { en: 'sun', vi: 'mặt trời', paint: 'yellow' };

/* ---------------- các bức tranh, từ dễ tới khó ---------------- */

export const coloringPictures: ColoringPicture[] = [
  {
    id: 'icecream', en: 'ice cream', vi: 'cây kem',
    parts: {
      bg: { en: 'background', vi: 'nền', paint: 'lightblue' },
      cone: { en: 'cone', vi: 'vỏ ốc quế', paint: 'orange' },
      cream: { en: 'ice cream', vi: 'viên kem', paint: 'pink' },
      candy: { en: 'candies', vi: 'mấy viên kẹo', paint: 'yellow' },
      cherry: { en: 'cherry', vi: 'quả anh đào', paint: 'red' },
    },
    pieces: [
      ['bg', PAPER],
      ['cone', 'M 88 160 H 212 L 150 288 z'],
      ['cream', oval(108, 140, 46, 40)], ['cream', oval(192, 140, 46, 40)], ['cream', oval(150, 92, 52, 46)],
      ['candy', oval(96, 134, 11)], ['candy', oval(204, 134, 11)], ['candy', oval(150, 100, 11)],
      ['cherry', oval(150, 38, 18)],
    ],
    ink: 'M 112 210 L 176 182 M 131 249 L 195 195 M 188 210 L 124 182 M 169 249 L 105 195 M 150 20 Q 156 6 172 6',
  },
  {
    id: 'fish', en: 'fish', vi: 'con cá',
    parts: {
      sea: { en: 'sea', vi: 'biển', paint: 'lightblue' },
      sand: { en: 'sand', vi: 'cát', paint: 'yellow' },
      weed: { en: 'plants', vi: 'rong biển', paint: 'green' },
      body: { en: 'fish', vi: 'con cá', paint: 'orange' },
      fin: { en: 'fins', vi: 'vây và đuôi', paint: 'red' },
      stripe: { en: 'stripes', vi: 'sọc', paint: 'white' },
      bubble: { en: 'bubbles', vi: 'bong bóng', paint: 'blue' },
    },
    pieces: [
      ['sea', PAPER],
      ['weed', 'M 26 290 C 6 255 52 240 28 200 C 66 228 38 260 62 290 z'], ['weed', 'M 232 290 C 212 252 256 238 238 212 C 276 232 246 262 270 290 z'],
      ['sand', 'M -10 272 Q 75 254 150 270 Q 225 284 310 264 V 310 H -10 z'],
      ['fin', 'M 210 150 L 276 96 Q 256 150 276 204 z'], ['fin', 'M 108 106 Q 150 40 194 114 z'],
      ['body', 'M 56 150 C 88 78 190 78 222 150 C 190 222 88 222 56 150 z'],
      ['stripe', 'M 118 99 Q 134 95 148 96 Q 170 150 148 204 Q 134 205 118 201 Q 140 150 118 99 z'],
      ['stripe', 'M 172 102 L 192 114 Q 206 150 192 186 L 172 198 Q 190 150 172 102 z'],
      ['bubble', oval(42, 108, 14)], ['bubble', oval(66, 70, 11)], ['bubble', oval(40, 36, 17)],
    ],
    ink: 'M 68 168 Q 82 178 94 168',
    dots: oval(92, 138, 8),
  },
  {
    id: 'butterfly', en: 'butterfly', vi: 'con bướm',
    parts: {
      sky: SKY,
      grass: GROUND,
      wing: { en: 'wings', vi: 'đôi cánh', paint: 'purple' },
      spot: { en: 'spots', vi: 'đốm trên cánh', paint: 'yellow' },
      body: { en: 'body', vi: 'thân', paint: 'brown' },
      head: { en: 'head', vi: 'cái đầu', paint: 'orange' },
    },
    pieces: [
      ['sky', PAPER], ['grass', GRASS],
      ...both('wing', 'M 146 140 C 112 32 16 36 24 100 C 30 152 100 166 146 150 z'),
      ...both('wing', 'M 146 152 C 88 152 42 184 60 226 C 84 268 140 222 148 172 z'),
      ['spot', oval(76, 98, 23, 20)], ['spot', oval(224, 98, 23, 20)], ['spot', oval(94, 202, 17)], ['spot', oval(206, 202, 17)],
      ['body', oval(150, 166, 12, 58)], ['head', oval(150, 98, 19)],
    ],
    ink: 'M 142 80 Q 130 48 110 44 M 158 80 Q 170 48 190 44 M 144 103 Q 150 109 156 103',
    dots: `${oval(110, 44, 5)} ${oval(190, 44, 5)} ${oval(143, 95, 3)} ${oval(157, 95, 3)}`,
  },
  {
    id: 'car', en: 'car', vi: 'ô tô',
    parts: {
      sky: SKY,
      cloud: { en: 'clouds', vi: 'đám mây', paint: 'white' },
      road: { en: 'road', vi: 'con đường', paint: 'gray' },
      car: { en: 'car', vi: 'thân xe', paint: 'red' },
      window: { en: 'windows', vi: 'cửa sổ', paint: 'blue' },
      wheel: { en: 'wheels', vi: 'bánh xe', paint: 'black' },
      light: { en: 'light', vi: 'đèn xe', paint: 'yellow' },
    },
    pieces: [
      ['sky', PAPER], ['cloud', cloud(40, 72)], ['cloud', cloud(208, 56)],
      ['road', rect(-10, 214, 320, 96)],
      ['car', 'M 24 210 V 162 Q 26 142 52 140 L 82 137 Q 98 90 124 88 H 186 Q 208 92 224 137 L 256 143 Q 276 148 276 172 V 210 z'],
      ['window', 'M 101 137 Q 112 106 128 104 H 148 V 137 z'], ['window', 'M 160 104 H 184 Q 197 107 207 137 H 160 z'],
      ['wheel', oval(84, 212, 30)], ['wheel', oval(216, 212, 30)],
      ['light', oval(264, 172, 11, 13)],
    ],
    ink: 'M 154 140 V 200 M 166 156 H 182 M 20 268 H 70 M 115 268 H 185 M 230 268 H 280',
  },
  {
    id: 'house', en: 'house', vi: 'ngôi nhà',
    parts: {
      sky: SKY,
      sun: SUN,
      grass: GROUND,
      chimney: { en: 'chimney', vi: 'ống khói', paint: 'gray' },
      wall: { en: 'wall', vi: 'bức tường', paint: 'peach' },
      roof: { en: 'roof', vi: 'mái nhà', paint: 'red' },
      door: { en: 'door', vi: 'cửa ra vào', paint: 'blue' },
      window: { en: 'windows', vi: 'cửa sổ', paint: 'yellow' },
      tree: { en: 'tree', vi: 'cái cây', paint: 'lightgreen' },
      trunk: { en: 'trunk', vi: 'thân cây', paint: 'brown' },
    },
    pieces: [
      ['sky', PAPER], ['sun', oval(254, 48, 28)], ['grass', GRASS],
      ['trunk', rect(238, 196, 22, 70, 3)], ['tree', oval(249, 158, 38, 50)],
      ['chimney', rect(160, 72, 28, 60)],
      ['wall', rect(42, 146, 156, 124)],
      ['roof', 'M 20 150 L 120 60 L 220 150 z'],
      ['door', 'M 100 270 V 210 Q 120 186 140 210 V 270 z'],
      ['window', rect(54, 172, 34, 36, 3)], ['window', rect(152, 172, 34, 36, 3)],
    ],
    ink: 'M 71 172 V 208 M 54 190 H 88 M 169 172 V 208 M 152 190 H 186 M 254 8 V 2 M 292 28 L 298 24 M 216 28 L 210 24 M 214 62 L 206 66',
    dots: oval(131, 238, 4),
  },
  {
    id: 'rocket', en: 'rocket', vi: 'tên lửa',
    parts: {
      sky: { ...SKY, paint: 'blue' },
      star: { en: 'stars', vi: 'những ngôi sao', paint: 'yellow' },
      planet: { en: 'planet', vi: 'hành tinh', paint: 'purple' },
      fire: { en: 'fire', vi: 'ngọn lửa', paint: 'orange' },
      wing: { en: 'wings', vi: 'đôi cánh', paint: 'green' },
      rocket: { en: 'rocket', vi: 'thân tên lửa', paint: 'white' },
      nose: { en: 'nose', vi: 'mũi tên lửa', paint: 'red' },
      window: { en: 'window', vi: 'cửa sổ', paint: 'lightblue' },
    },
    pieces: [
      ['sky', PAPER], ['star', star(246, 60, 24)], ['star', star(252, 176, 18)], ['star', star(40, 186, 20)],
      ['planet', oval(56, 74, 28)],
      ['fire', 'M 122 220 Q 112 256 134 262 Q 140 284 150 292 Q 160 284 166 262 Q 188 256 178 220 z'],
      ...both('wing', 'M 110 160 C 72 178 64 214 70 246 L 118 222 z'),
      ['rocket', 'M 110 108 Q 150 86 190 108 C 206 150 204 194 186 226 H 114 C 96 194 94 150 110 108 z'],
      ['nose', 'M 110 108 C 116 66 134 36 150 20 C 166 36 184 66 190 108 Q 150 86 110 108 z'],
      ['window', oval(150, 150, 24)],
    ],
    ink: 'M 14 92 Q 60 102 98 50 M 116 206 H 184 M 140 142 Q 144 134 152 134',
  },
  {
    id: 'cat', en: 'cat', vi: 'con mèo',
    parts: {
      bg: { en: 'background', vi: 'nền', paint: 'lightgreen' },
      ball: { en: 'ball', vi: 'cuộn len', paint: 'blue' },
      tail: { en: 'tail', vi: 'cái đuôi', paint: 'brown' },
      body: { en: 'body', vi: 'thân', paint: 'orange' },
      belly: { en: 'belly', vi: 'cái bụng', paint: 'white' },
      ear: { en: 'ears', vi: 'đôi tai', paint: 'pink' },
      head: { en: 'head', vi: 'cái đầu', paint: 'yellow' },
      bow: { en: 'bow', vi: 'cái nơ', paint: 'red' },
    },
    pieces: [
      ['bg', PAPER], ['ball', oval(48, 246, 34)],
      ['tail', 'M 200 272 C 276 276 288 190 252 164 C 236 156 226 174 238 186 C 254 208 236 242 200 242 z'],
      ['body', 'M 112 150 C 84 196 80 250 92 276 Q 150 288 208 276 C 220 250 216 196 188 150 z'],
      ['belly', oval(150, 232, 32, 36)],
      ...both('ear', 'M 92 92 L 92 24 L 142 60 z'),
      ['head', oval(150, 108, 66, 54)],
      ...both('bow', 'M 150 172 L 114 152 Q 106 172 114 194 z'), ['bow', oval(150, 173, 11)],
    ],
    ink: 'M 150 126 V 132 Q 142 142 134 134 M 150 132 Q 158 142 166 134 M 100 118 L 66 110 M 100 128 L 66 132 M 200 118 L 234 110 M 200 128 L 234 132 M 24 226 Q 50 236 74 224 M 16 250 Q 48 262 80 246 M 48 212 Q 34 246 50 280',
    dots: `${oval(124, 104, 8, 10)} ${oval(176, 104, 8, 10)} M 142 118 H 158 L 150 128 z`,
  },
  {
    id: 'dinosaur', en: 'dinosaur', vi: 'khủng long',
    parts: {
      sky: SKY,
      sun: SUN,
      grass: { ...GROUND, paint: 'lightgreen' },
      spike: { en: 'spikes', vi: 'gai trên lưng', paint: 'orange' },
      dino: { en: 'dinosaur', vi: 'khủng long', paint: 'green' },
      spot: { en: 'spots', vi: 'đốm trên người', paint: 'purple' },
      egg: { en: 'egg', vi: 'quả trứng', paint: 'pink' },
    },
    pieces: [
      ['sky', PAPER], ['sun', oval(246, 52, 28)], ['grass', GRASS],
      ['spike', 'M 116 56 L 146 58 L 124 92 z'], ['spike', 'M 122 92 L 154 98 L 128 132 z'],
      ['spike', 'M 140 152 L 158 112 L 184 144 z'], ['spike', 'M 180 146 L 206 110 L 222 158 z'], ['spike', 'M 218 156 L 254 142 L 246 196 z'],
      ['dino', 'M 58 92 C 48 50 104 32 122 66 C 134 94 122 126 142 148 C 178 128 226 138 242 184 C 252 208 270 216 292 204 C 286 240 254 246 234 234 V 270 H 202 V 240 H 154 V 270 H 122 V 218 C 98 190 96 142 94 114 C 80 118 62 110 58 92 z'],
      ['spot', oval(158, 180, 14, 12)], ['spot', oval(194, 168, 12, 10)], ['spot', oval(208, 200, 14, 12)],
      ['egg', oval(52, 240, 27, 34)],
    ],
    ink: 'M 64 98 Q 78 106 92 94 M 30 236 L 42 244 L 52 234 L 62 244 L 74 236',
    dots: oval(88, 74, 7, 8),
  },
  {
    id: 'robot', en: 'robot', vi: 'người máy',
    parts: {
      bg: { en: 'background', vi: 'nền', paint: 'yellow' },
      light: { en: 'light', vi: 'bóng đèn', paint: 'red' },
      ear: { en: 'ears', vi: 'đôi tai', paint: 'orange' },
      head: { en: 'head', vi: 'cái đầu', paint: 'lightblue' },
      eye: { en: 'eyes', vi: 'đôi mắt', paint: 'white' },
      arm: { en: 'arms', vi: 'đôi tay', paint: 'gray' },
      leg: { en: 'legs', vi: 'đôi chân', paint: 'purple' },
      body: { en: 'body', vi: 'thân', paint: 'blue' },
      button: { en: 'buttons', vi: 'nút bấm', paint: 'pink' },
    },
    pieces: [
      ['bg', PAPER], ['light', oval(150, 24, 14)],
      ['ear', rect(74, 72, 24, 34, 6)], ['ear', rect(202, 72, 24, 34, 6)],
      ['arm', rect(42, 148, 34, 84, 16)], ['arm', rect(224, 148, 34, 84, 16)],
      ['leg', rect(98, 226, 40, 60, 8)], ['leg', rect(162, 226, 40, 60, 8)],
      ['head', rect(92, 48, 116, 82, 20)], ['eye', oval(124, 82, 17)], ['eye', oval(176, 82, 17)],
      ['body', rect(82, 142, 136, 98, 16)],
      ['button', oval(112, 200, 13)], ['button', oval(150, 200, 13)], ['button', oval(188, 200, 13)],
    ],
    ink: 'M 150 38 V 48 M 126 110 H 174 M 138 106 V 114 M 150 106 V 114 M 162 106 V 114 M 136 130 V 142 M 164 130 V 142 M 104 162 H 196 V 178 H 104 z M 76 190 H 82 M 218 190 H 224',
    dots: `${oval(126, 84, 6)} ${oval(174, 84, 6)}`,
  },
  {
    id: 'castle', en: 'castle', vi: 'lâu đài',
    parts: {
      sky: SKY,
      cloud: { en: 'clouds', vi: 'đám mây', paint: 'white' },
      flag: { en: 'flags', vi: 'lá cờ', paint: 'red' },
      tower: { en: 'towers', vi: 'tháp', paint: 'pink' },
      roof: { en: 'roofs', vi: 'mái tháp', paint: 'purple' },
      wall: { en: 'wall', vi: 'bức tường', paint: 'gray' },
      window: { en: 'windows', vi: 'cửa sổ', paint: 'yellow' },
      door: { en: 'door', vi: 'cánh cổng', paint: 'brown' },
      grass: GROUND,
    },
    pieces: [
      ['sky', PAPER], ['cloud', cloud(120, 72)],
      ...both('flag', 'M 64 40 V 8 L 98 18 L 64 28 z'),
      ['wall', 'M 90 144 H 112 V 160 H 136 V 144 H 164 V 160 H 188 V 144 H 210 V 276 H 90 z'],
      ...both('tower', 'M 34 112 H 96 V 276 H 34 z'),
      ...both('roof', 'M 22 116 L 64 40 L 108 116 z'),
      ['window', oval(65, 156, 14, 19)], ['window', oval(235, 156, 14, 19)],
      ['door', 'M 118 276 V 222 Q 150 172 182 222 V 276 z'],
      ['grass', 'M -10 268 Q 75 256 150 266 Q 225 274 310 260 V 310 H -10 z'],
    ],
    ink: 'M 150 200 V 264 M 50 206 H 66 M 60 224 H 80 M 234 206 H 250 M 220 226 H 240',
    dots: oval(142, 236, 4),
  },
  {
    id: 'princess', en: 'princess', vi: 'công chúa',
    parts: {
      bg: { en: 'background', vi: 'nền', paint: 'lightblue' },
      heart: { en: 'hearts', vi: 'trái tim', paint: 'red' },
      hair: { en: 'hair', vi: 'mái tóc', paint: 'brown' },
      face: { en: 'face', vi: 'khuôn mặt', paint: 'peach' },
      arm: { en: 'arms', vi: 'đôi tay', paint: 'peach' },
      dress: { en: 'dress', vi: 'chiếc váy', paint: 'pink' },
      belt: { en: 'belt', vi: 'thắt lưng', paint: 'purple' },
      crown: { en: 'crown', vi: 'vương miện', paint: 'gold' },
    },
    pieces: [
      ['bg', PAPER], ['heart', heart(42, 62, 20)], ['heart', heart(258, 62, 20)], ['heart', heart(36, 170, 16)], ['heart', heart(264, 170, 16)],
      ['hair', 'M 92 98 C 84 26 216 26 208 98 C 230 142 226 190 206 204 H 94 C 74 190 70 142 92 98 z'],
      ...both('arm', 'M 126 162 C 100 176 82 206 76 226 Q 80 240 94 236 C 102 218 114 206 128 198 z'),
      ['dress', 'M 122 156 Q 150 176 178 156 L 184 196 C 218 226 236 260 242 290 H 58 C 64 260 82 226 116 196 z'],
      ['belt', 'M 117 190 Q 150 202 183 190 L 188 206 Q 150 220 112 206 z'],
      ['face', oval(150, 112, 47, 45)],
      ['hair', 'M 102 112 C 98 58 202 58 198 112 C 188 92 172 84 158 82 C 144 96 118 98 102 112 z'],
      ['crown', 'M 114 68 L 106 24 L 131 44 L 150 12 L 169 44 L 194 24 L 186 68 Q 150 56 114 68 z'],
    ],
    ink: 'M 136 136 Q 150 148 164 136 M 72 262 Q 90 274 108 262 Q 129 274 150 262 Q 171 274 192 262 Q 210 274 228 262 M 121 110 L 114 106 M 179 110 L 186 106',
    dots: `${oval(131, 117, 6, 8)} ${oval(169, 117, 6, 8)}`,
  },
  {
    id: 'footballer', en: 'football player', vi: 'cầu thủ bóng đá',
    parts: {
      sky: SKY,
      grass: GROUND,
      hair: { en: 'hair', vi: 'mái tóc', paint: 'black' },
      face: { en: 'face', vi: 'khuôn mặt', paint: 'peach' },
      arm: { en: 'arms', vi: 'đôi tay', paint: 'peach' },
      leg: { en: 'legs', vi: 'đôi chân', paint: 'peach' },
      shirt: { en: 'shirt', vi: 'áo', paint: 'red' },
      shorts: { en: 'shorts', vi: 'quần đùi', paint: 'blue' },
      shoe: { en: 'shoes', vi: 'đôi giày', paint: 'orange' },
      ball: { en: 'ball', vi: 'quả bóng', paint: 'white' },
    },
    pieces: [
      ['sky', PAPER], ['grass', 'M -10 236 Q 75 222 150 232 Q 225 240 310 226 V 310 H -10 z'],
      ...both('leg', 'M 114 230 H 142 V 276 H 114 z'),
      ...both('shoe', 'M 98 290 Q 96 270 118 270 H 144 V 290 z'),
      ...both('arm', 'M 76 158 L 98 182 L 80 212 Q 62 216 58 198 z'),
      ['shorts', 'M 110 200 H 190 L 196 246 H 154 L 150 226 L 146 246 H 104 z'],
      ['shirt', 'M 112 122 Q 150 142 188 122 L 228 158 L 204 186 L 190 174 V 206 H 110 V 174 L 96 186 L 72 158 z'],
      ['face', oval(150, 84, 44, 45)],
      ['hair', 'M 104 86 C 92 16 208 16 196 86 C 186 62 170 58 150 62 C 130 58 114 62 104 86 z'],
      ['ball', oval(250, 256, 30)],
    ],
    ink: `M 134 158 L 140 154 V 188 ${oval(160, 171, 10, 17)} M 136 104 Q 150 118 164 104 M 250 242 L 263 252 L 258 267 H 242 L 237 252 z M 250 242 V 226 M 263 252 L 278 246 M 258 267 L 268 280 M 242 267 L 232 280 M 237 252 L 222 246`,
    dots: `${oval(134, 88, 6, 8)} ${oval(166, 88, 6, 8)}`,
  },
];

/** Khoá của mỗi mảnh: bộ phận + thứ tự trong bộ phận đó. */
export function pieceKeys(p: ColoringPicture): string[] {
  const n: Record<string, number> = {};
  return p.pieces.map(([part]) => {
    n[part] = (n[part] ?? 0) + 1;
    return `${part}.${n[part]}`;
  });
}

export const paintOf = (id: string | undefined) => PAINTS.find((c) => c.id === id);

/** Câu đề của trò "Nghe rồi tô", theo thứ tự trong `parts`. */
export function colorTasks(p: ColoringPicture) {
  return Object.entries(p.parts).map(([part, x]) => {
    const paint = paintOf(x.paint)!;
    return { part, paint, en: `Color the ${x.en} ${paint.en}.`, vi: `Tô ${x.vi} ${paint.vi}` };
  });
}

export const COLORING_STARS = { free: 2, listen: 3 } as const;
export type ColoringMode = keyof typeof COLORING_STARS;
