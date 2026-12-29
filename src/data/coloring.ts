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
  /** Tranh nhiều chi tiết nhỏ thì vẽ nét mảnh hơn. */
  thin?: true;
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
/** Dời và phóng một hình viết quanh gốc (0, 0). Cùng giới hạn lệnh như `flip`. */
function place(d: string, x: number, y: number, k: number, kx = k): string {
  let cmd = '';
  let i = 0;
  return d.split(/\s+/).map((tok) => {
    if (/^[a-z]$/i.test(tok)) {
      cmd = tok;
      i = 0;
      return tok;
    }
    const isX = cmd === 'H' || (cmd !== 'V' && i++ % 2 === 0);
    return (isX ? x + Number(tok) * kx : y + Number(tok) * k).toFixed(1);
  }).join(' ');
}
const both = (part: string, d: string): [string, string][] => [[part, d], [part, flip(d)]];

// Tràn ra ngoài khung để không lộ viền ở mép tranh.
const PAPER = rect(-10, -10, 320, 320);
const GRASS = 'M -10 262 Q 75 246 150 258 Q 225 268 310 250 V 310 H -10 z';

const SKY = { en: 'sky', vi: 'bầu trời', paint: 'lightblue' };
const GROUND = { en: 'grass', vi: 'bãi cỏ', paint: 'green' };
const SUN = { en: 'sun', vi: 'mặt trời', paint: 'yellow' };

/** Gấu kẹo dẻo nhỏ: thân liền tay chân, đầu liền tai. */
const GUMMY_BODY = 'M -26 38 C -60 26 -76 56 -52 68 C -44 72 -38 70 -34 66 C -38 82 -36 94 -34 98 C -64 98 -64 136 -34 136 H -8 L 0 126 L 8 136 H 34 C 64 136 64 98 34 98 C 36 94 38 82 34 66 C 38 70 44 72 52 68 C 76 56 60 26 26 38 z';
const GUMMY_HEAD = 'M -30 -34 C -56 -66 -78 -20 -48 -10 C -58 26 -30 46 0 46 C 30 46 58 26 48 -10 C 78 -20 56 -66 30 -34 C 14 -42 -14 -42 -30 -34 z';
const gummyInk = (x: number, y: number, k: number) => place('M -10 20 Q 0 30 10 20 M 0 14 V 24', x, y, k);
const gummyDots = (x: number, y: number, k: number) =>
  `${oval(x - 18 * k, y, 5 * k, 7 * k)} ${oval(x + 18 * k, y, 5 * k, 7 * k)} ${oval(x, y + 12 * k, 7 * k, 5 * k)}`;

const HAIR = 'M 92 98 C 84 26 216 26 208 98 C 230 142 226 190 206 204 H 94 C 74 190 70 142 92 98 z';
const FRINGE = 'M 102 112 C 98 58 202 58 198 112 C 188 92 172 84 158 82 C 144 96 118 98 102 112 z';
const CROWN = 'M 114 68 L 106 24 L 131 44 L 150 12 L 169 44 L 194 24 L 186 68 Q 150 56 114 68 z';
const LASHES = 'M 136 136 Q 150 148 164 136 M 121 110 L 114 106 M 179 110 L 186 106';
const PRETTY_EYES = `${oval(131, 117, 6, 8)} ${oval(169, 117, 6, 8)}`;
/** Một bạn ca sĩ, đứng quanh trục x = 0, cao chừng 226. Ba bạn khác nhau ở mái tóc. */
const FACE = 'M -26 44 C -26 8 26 8 26 44 C 26 80 -26 80 -26 44 z';
const BANGS = 'M -28 48 C -34 4 34 4 28 48 C 20 32 8 26 -4 28 C -14 36 -24 36 -28 48 z';
const HAIRS = {
  pigtails: ['M -20 30 C -54 14 -64 74 -46 104 C -34 92 -30 72 -22 56 z', 'M 20 30 C 54 14 64 74 46 104 C 34 92 30 72 22 56 z'],
  long: ['M -30 44 C -38 -4 38 -4 30 44 L 38 122 H -38 z'],
  bob: ['M -32 40 C -40 -4 40 -4 32 40 C 38 60 38 72 34 82 H -34 C -38 72 -38 60 -32 40 z'],
};
function singer(x: number, y: number, k: number, hair: keyof typeof HAIRS): [string, string][] {
  const at = (d: string) => place(d, x, y, k);
  const pair = (part: string, d: string): [string, string][] => [[part, at(d)], [part, place(d, x, y, k, -k)]];
  return [
    ...HAIRS[hair].map((d): [string, string] => ['hair', at(d)]),
    ...pair('leg', 'M -22 150 H -5 V 204 H -22 z'),
    ...pair('boot', 'M -24 186 H -3 V 226 H -32 Q -34 212 -24 206 z'),
    ['arm', at('M -16 78 C -34 88 -44 108 -42 128 L -29 130 C -28 116 -22 108 -14 104 z')],
    ['dress', at('M -19 70 Q 0 84 19 70 L 20 110 L 38 158 Q 0 172 -38 158 L -20 110 z')],
    ['arm', at('M 17 76 C 26 80 31 86 34 92 L 28 72 L 40 68 L 50 100 C 48 114 28 112 16 102 z')],
    ['face', at(FACE)], ['hair', at(BANGS)],
    ['mic', at('M 24 62 C 14 50 32 38 40 50 C 46 60 34 70 24 62 z')],
  ];
}
const singerFace = (x: number, y: number, k: number) => `${oval(x - 10 * k, y + 47 * k, 3.4 * k, 4.6 * k)} ${oval(x + 10 * k, y + 47 * k, 3.4 * k, 4.6 * k)}`;
const singerInk = (x: number, y: number, k: number) => place('M -7 57 Q 0 64 7 57 M -20 112 Q 0 120 20 112', x, y, k);
const SNOW = 'M -10 262 Q 75 244 150 258 Q 225 270 310 250 V 310 H -10 z';

/* ---------------- các bức tranh ---------------- */

export const coloringPictures: ColoringPicture[] = [
  {
    id: 'gummy', en: 'gummy bear', vi: 'gấu kẹo dẻo',
    parts: {
      bg: { en: 'background', vi: 'nền', paint: 'lightblue' },
      candy: { en: 'candies', vi: 'mấy viên kẹo', paint: 'yellow' },
      ear: { en: 'ears', vi: 'đôi tai', paint: 'pink' },
      arm: { en: 'arms', vi: 'đôi tay', paint: 'orange' },
      body: { en: 'body', vi: 'thân', paint: 'red' },
      belly: { en: 'belly', vi: 'cái bụng', paint: 'peach' },
      leg: { en: 'legs', vi: 'đôi chân', paint: 'purple' },
      head: { en: 'head', vi: 'cái đầu', paint: 'green' },
    },
    pieces: [
      ['bg', PAPER],
      ['candy', oval(38, 46, 20)], ['candy', oval(262, 46, 20)], ['candy', oval(32, 236, 18)], ['candy', oval(268, 236, 18)],
      ['ear', oval(96, 50, 28)], ['ear', oval(204, 50, 28)],
      ...both('arm', 'M 112 146 C 78 122 40 156 58 188 C 72 210 100 202 114 190 z'),
      ['body', oval(150, 198, 64, 68)], ['belly', oval(150, 200, 36, 42)],
      ['leg', oval(98, 260, 36, 28)], ['leg', oval(202, 260, 36, 28)],
      ['head', oval(150, 92, 68, 56)],
    ],
    ink: 'M 150 112 V 122 M 132 120 Q 150 138 168 120 M 26 40 Q 38 30 50 40 M 250 40 Q 262 30 274 40 M 84 252 Q 98 244 112 252 M 188 252 Q 202 244 216 252',
    dots: `${oval(122, 86, 8, 11)} ${oval(178, 86, 8, 11)} ${oval(150, 106, 12, 8)}`,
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
      ['hair', HAIR],
      ...both('arm', 'M 126 162 C 100 176 82 206 76 226 Q 80 240 94 236 C 102 218 114 206 128 198 z'),
      ['dress', 'M 122 156 Q 150 176 178 156 L 184 196 C 218 226 236 260 242 290 H 58 C 64 260 82 226 116 196 z'],
      ['belt', 'M 117 190 Q 150 202 183 190 L 188 206 Q 150 220 112 206 z'],
      ['face', oval(150, 112, 47, 45)],
      ['hair', FRINGE],
      ['crown', CROWN],
    ],
    ink: `${LASHES} M 72 262 Q 90 274 108 262 Q 129 274 150 262 Q 171 274 192 262 Q 210 274 228 262`,
    dots: PRETTY_EYES,
  },
  {
    id: 'popstars', en: 'pop stars', vi: 'ba bạn ca sĩ', thin: true,
    parts: {
      bg: { en: 'background', vi: 'nền', paint: 'purple' },
      star: { en: 'stars', vi: 'những ngôi sao', paint: 'yellow' },
      stage: { en: 'stage', vi: 'sân khấu', paint: 'blue' },
      hair: { en: 'hair', vi: 'mái tóc', paint: 'brown' },
      face: { en: 'faces', vi: 'khuôn mặt', paint: 'peach' },
      arm: { en: 'arms', vi: 'đôi tay', paint: 'peach' },
      leg: { en: 'legs', vi: 'đôi chân', paint: 'peach' },
      dress: { en: 'dresses', vi: 'váy', paint: 'pink' },
      boot: { en: 'boots', vi: 'đôi bốt', paint: 'white' },
      mic: { en: 'microphones', vi: 'micro', paint: 'gold' },
    },
    pieces: [
      ['bg', PAPER], ['star', star(34, 34, 20)], ['star', star(266, 34, 20)], ['star', star(98, 26, 14)], ['star', star(202, 26, 14)],
      ['stage', 'M -10 250 Q 150 228 310 250 V 310 H -10 z'],
      ...singer(56, 72, 0.88, 'pigtails'), ...singer(244, 72, 0.88, 'bob'), ...singer(150, 48, 1.02, 'long'),
    ],
    ink: `${singerInk(56, 72, 0.88)} ${singerInk(244, 72, 0.88)} ${singerInk(150, 48, 1.02)}`,
    dots: `${singerFace(56, 72, 0.88)} ${singerFace(244, 72, 0.88)} ${singerFace(150, 48, 1.02)}`,
  },
  {
    id: 'santa', en: 'Santa Claus', vi: 'ông già Nô-en',
    parts: {
      sky: { ...SKY, paint: 'blue' },
      snow: { en: 'snow', vi: 'tuyết', paint: 'lightblue' },
      bag: { en: 'bag', vi: 'túi quà', paint: 'brown' },
      boot: { en: 'boots', vi: 'đôi ủng', paint: 'black' },
      suit: { en: 'coat', vi: 'áo khoác', paint: 'red' },
      glove: { en: 'gloves', vi: 'găng tay', paint: 'green' },
      belt: { en: 'belt', vi: 'thắt lưng', paint: 'gold' },
      face: { en: 'face', vi: 'khuôn mặt', paint: 'peach' },
      beard: { en: 'beard', vi: 'bộ râu', paint: 'white' },
      hat: { en: 'hat', vi: 'cái mũ', paint: 'red' },
      fur: { en: 'fur', vi: 'viền lông mũ', paint: 'white' },
    },
    pieces: [
      ['sky', PAPER], ['snow', SNOW],
      ['bag', 'M 206 150 C 212 128 250 122 262 142 C 306 170 304 256 270 272 H 200 z'],
      ...both('boot', 'M 92 256 H 142 V 292 H 78 Q 70 272 92 268 z'),
      ['suit', 'M 106 168 C 72 200 66 236 66 268 Q 150 284 234 268 C 234 236 228 200 194 168 z'],
      ...both('suit', 'M 106 166 C 64 176 42 208 42 234 L 76 246 C 82 226 94 212 110 206 z'),
      ['glove', oval(56, 244, 19)], ['glove', oval(244, 244, 19)],
      ['belt', 'M 68 234 Q 150 250 232 234 L 234 254 Q 150 270 66 254 z'],
      ['face', oval(150, 108, 50, 44)],
      ['beard', 'M 98 104 C 78 164 116 214 150 218 C 184 214 222 164 202 104 C 192 128 178 134 166 126 C 158 120 142 120 134 126 C 122 134 108 128 98 104 z'],
      ['hat', 'M 98 82 C 104 26 164 2 216 38 C 238 54 244 74 242 92 L 226 92 C 220 72 208 66 198 68 L 202 84 z'],
      ['fur', 'M 94 72 Q 150 52 206 72 Q 220 86 206 98 Q 150 78 94 98 Q 80 86 94 72 z'], ['fur', oval(236, 102, 17)],
    ],
    ink: 'M 138 150 Q 150 160 162 150 M 136 238 H 164 V 262 H 136 z M 30 60 V 80 M 20 70 H 40 M 272 40 V 56 M 264 48 H 280 M 40 140 V 156 M 32 148 H 48 M 236 160 Q 250 150 262 156',
    dots: `${oval(132, 104, 5, 7)} ${oval(168, 104, 5, 7)} ${oval(150, 118, 8, 6)}`,
  },
  {
    id: 'mermaid', en: 'mermaid princess', vi: 'công chúa tiên cá',
    parts: {
      sea: { en: 'sea', vi: 'biển', paint: 'lightblue' },
      bubble: { en: 'bubbles', vi: 'bong bóng', paint: 'white' },
      shell: { en: 'shells', vi: 'vỏ sò', paint: 'orange' },
      hair: { en: 'hair', vi: 'mái tóc', paint: 'red' },
      arm: { en: 'arms', vi: 'đôi tay', paint: 'peach' },
      fin: { en: 'fin', vi: 'vây đuôi', paint: 'purple' },
      tail: { en: 'tail', vi: 'cái đuôi', paint: 'green' },
      top: { en: 'top', vi: 'chiếc áo', paint: 'pink' },
      face: { en: 'face', vi: 'khuôn mặt', paint: 'peach' },
      crown: { en: 'crown', vi: 'vương miện', paint: 'gold' },
    },
    pieces: [
      ['sea', PAPER], ['bubble', oval(38, 48, 18)], ['bubble', oval(62, 98, 13)], ['bubble', oval(262, 70, 20)], ['bubble', oval(250, 124, 12)],
      ...both('shell', 'M 40 280 C 4 262 18 222 48 226 C 80 222 92 262 56 280 z'),
      ['hair', HAIR],
      ...both('arm', 'M 126 160 C 100 172 82 196 78 214 Q 82 228 96 224 C 104 208 116 200 128 194 z'),
      ['fin', 'M 150 250 C 134 256 104 260 94 292 C 122 298 140 290 150 280 C 160 290 178 298 206 292 C 196 260 166 256 150 250 z'],
      ['tail', 'M 116 186 Q 150 198 184 186 C 200 222 180 250 162 266 H 138 C 120 250 100 222 116 186 z'],
      ['top', 'M 122 154 Q 150 174 178 154 L 186 190 Q 150 204 114 190 z'],
      ['face', oval(150, 112, 47, 45)], ['hair', FRINGE], ['crown', CROWN],
    ],
    ink: `${LASHES} M 124 216 Q 133 226 142 216 Q 151 226 160 216 Q 169 226 178 216 M 132 236 Q 141 246 150 236 Q 159 246 168 236 M 48 234 V 272 M 32 240 L 42 272 M 64 240 L 54 272 M 252 234 V 272 M 236 240 L 246 272 M 268 240 L 258 272`,
    dots: PRETTY_EYES,
  },
  {
    id: 'gummies', en: 'gummy bear family', vi: 'gia đình gấu kẹo dẻo',
    parts: {
      sky: { ...SKY, paint: 'pink' },
      cloud: { en: 'clouds', vi: 'đám mây', paint: 'white' },
      grass: GROUND,
      lolly: { en: 'lollipops', vi: 'kẹo mút', paint: 'orange' },
      big: { en: 'big bear', vi: 'gấu to', paint: 'purple' },
      baby: { en: 'baby bears', vi: 'hai bạn gấu con', paint: 'yellow' },
    },
    pieces: [
      ['sky', PAPER], ['cloud', cloud(20, 62)], ['cloud', cloud(226, 62)], ['grass', GRASS],
      ['lolly', oval(38, 128, 25)], ['lolly', oval(262, 128, 25)],
      ['big', place(GUMMY_BODY, 150, 100, 1.12)], ['big', place(GUMMY_HEAD, 150, 88, 1.12)],
      ['baby', place(GUMMY_BODY, 74, 214, 0.56)], ['baby', place(GUMMY_HEAD, 74, 206, 0.66)],
      ['baby', place(GUMMY_BODY, 226, 214, 0.56)], ['baby', place(GUMMY_HEAD, 226, 206, 0.66)],
    ],
    ink: `${gummyInk(150, 88, 1.12)} ${gummyInk(74, 206, 0.66)} ${gummyInk(226, 206, 0.66)} M 38 153 V 176 M 262 153 V 176 M 38 128 Q 48 118 50 132 Q 44 146 30 142 Q 18 130 28 116 M 262 128 Q 272 118 274 132 Q 268 146 254 142 Q 242 130 252 116`,
    dots: `${gummyDots(150, 88, 1.12)} ${gummyDots(74, 206, 0.66)} ${gummyDots(226, 206, 0.66)}`,
  },
  {
    id: 'christmas', en: 'Christmas tree', vi: 'cây thông Nô-en',
    parts: {
      sky: { ...SKY, paint: 'purple' },
      snow: { en: 'snow', vi: 'tuyết', paint: 'white' },
      trunk: { en: 'trunk', vi: 'thân cây', paint: 'brown' },
      tree: { en: 'tree', vi: 'cây thông', paint: 'green' },
      star: { en: 'star', vi: 'ngôi sao', paint: 'yellow' },
      ball: { en: 'balls', vi: 'quả châu', paint: 'red' },
      gift: { en: 'gifts', vi: 'hộp quà', paint: 'blue' },
      ribbon: { en: 'ribbons', vi: 'ruy băng', paint: 'pink' },
    },
    pieces: [
      ['sky', PAPER], ['snow', SNOW], ['trunk', rect(134, 228, 32, 44, 3)],
      ['tree', 'M 150 130 C 172 178 206 210 240 226 Q 150 254 60 226 C 94 210 128 178 150 130 z'],
      ['tree', 'M 150 84 C 168 128 196 156 222 170 Q 150 194 78 170 C 104 156 132 128 150 84 z'],
      ['tree', 'M 150 42 C 164 80 184 104 204 116 Q 150 136 96 116 C 116 104 136 80 150 42 z'],
      ['star', star(150, 36, 28)],
      ['ball', oval(150, 100, 12)], ['ball', oval(120, 154, 13)], ['ball', oval(178, 154, 13)], ['ball', oval(98, 212, 13)], ['ball', oval(150, 214, 13)], ['ball', oval(202, 212, 13)],
      ['gift', rect(20, 236, 62, 52, 4)], ['gift', rect(218, 236, 62, 52, 4)],
      ['ribbon', rect(43, 236, 16, 52)], ['ribbon', rect(241, 236, 16, 52)],
    ],
    ink: 'M 51 236 C 30 206 20 232 51 236 C 82 232 72 206 51 236 M 249 236 C 228 206 218 232 249 236 C 280 232 270 206 249 236 M 40 60 V 80 M 30 70 H 50 M 258 90 V 110 M 248 100 H 268 M 44 150 V 166 M 36 158 H 52 M 252 40 V 56 M 244 48 H 260',
  },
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

export const COLORING_STARS = { brush: 3, free: 2, listen: 3 } as const;
export type ColoringMode = keyof typeof COLORING_STARS;
