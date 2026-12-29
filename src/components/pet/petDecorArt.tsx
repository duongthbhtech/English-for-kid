import { memo, type ReactNode } from 'react';
import { decorOf, type DecorSlot, type HomeRoom, type RoomDecor } from '../../data/petDecor';
import { INK, Shape, oval } from './petParts';
import { Rod } from './petItemScenes';

/**
 * Căn phòng và đồ trang trí, vẽ chung một khung 360×300: tường từ 0 tới FLOOR, dưới là sàn.
 * Mỗi món vẽ sẵn đúng chỗ nó đứng, nên bày ra chỉ là vẽ thêm; `box` là khung nhìn khi hiện
 * riêng món đó ở cửa hàng. Khoảng giữa (x 105–255) chừa cho thú.
 */
const W = 360;
const H = 300;
const FLOOR = 210;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const box = (x: number, y: number, w: number, h: number, r = 5) =>
  `M ${x + r} ${y} H ${x + w - r} Q ${x + w} ${y} ${x + w} ${y + r} V ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} H ${x + r} Q ${x} ${y + h} ${x} ${y + h - r} V ${y + r} Q ${x} ${y} ${x + r} ${y} z`;

function Blossom({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={x} cy={y - r} r={r * 0.8} fill={color} transform={`rotate(${a} ${x} ${y})`} />)}
      <circle cx={x} cy={y} r={r * 0.7} fill="#ffd84d" />
    </g>
  );
}

const starPath = (x: number, y: number, r: number) =>
  range(10).map((i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const k = i % 2 ? r * 0.45 : r;
    return `${i ? 'L' : 'M'} ${(x + Math.cos(a) * k).toFixed(1)} ${(y + Math.sin(a) * k).toFixed(1)}`;
  }).join(' ') + ' z';

/** Lưới so le phủ kín tường. */
const wallGrid = range(6).flatMap((r) => range(9).map((c) => [c * 45 + (r % 2 ? 22 : 0), r * 38 + 14] as const));

interface Art { box: string; Art: () => ReactNode }

export const DECOR_ART: Record<string, Art> = {
  /* ------------ tường, sàn, cửa sổ, thảm, đèn ------------ */
  'wp-stars': { box: '20 20 100 100', Art: () => (
    <>
      <path d={`M 0 0 H ${W} V ${FLOOR} H 0 z`} fill="#d3c6fb" />
      {wallGrid.map(([x, y], i) => <path key={i} d={starPath(x, y, i % 3 ? 6 : 9)} fill="#ffe27a" />)}
    </>
  ) },
  'wp-stripes': { box: '20 20 100 100', Art: () => (
    <>
      <path d={`M 0 0 H ${W} V ${FLOOR} H 0 z`} fill="#fff6f8" />
      {range(9).map((i) => <rect key={i} x={i * 40} y="0" width="20" height={FLOOR} fill="#ffc9d8" />)}
    </>
  ) },
  'wp-flowers': { box: '20 20 100 100', Art: () => (
    <>
      <path d={`M 0 0 H ${W} V ${FLOOR} H 0 z`} fill="#d6f3e2" />
      {wallGrid.map(([x, y], i) => <Blossom key={i} x={x} y={y} r={5} color={['#ff9fc0', '#ffffff', '#b3a6f7'][i % 3]} />)}
    </>
  ) },
  'fl-wood': { box: '0 210 90 90', Art: () => (
    <>
      <path d={`M 0 ${FLOOR} H ${W} V ${H} H 0 z`} fill="#e6b27a" />
      {range(5).map((r) => <path key={r} d={`M 0 ${FLOOR + 18 * r} H ${W}`} stroke="#bd8147" strokeWidth="2.4" />)}
      {range(5).flatMap((r) => range(4).map((c) => <path key={`${r}-${c}`} d={`M ${c * 100 + (r % 2 ? 70 : 20)} ${FLOOR + 18 * r} v 18`} stroke="#bd8147" strokeWidth="2.4" />))}
    </>
  ) },
  'fl-tiles': { box: '0 210 90 90', Art: () => (
    <>
      <path d={`M 0 ${FLOOR} H ${W} V ${H} H 0 z`} fill="#ffffff" />
      {range(3).flatMap((r) => range(6).map((c) => <rect key={`${r}-${c}`} x={c * 60 + (r % 2 ? 30 : 0)} y={FLOOR + r * 30} width="30" height="30" fill="#a9daf5" />))}
    </>
  ) },
  curtains: { box: '12 22 102 88', Art: () => (
    <>
      <Shape d="M 22 34 H 46 Q 46 70 28 104 H 20 z" fill="#ff9fc0" />
      <Shape d="M 104 34 H 80 Q 80 70 98 104 H 106 z" fill="#ff9fc0" />
      <path d="M 30 38 Q 32 66 25 98 M 38 38 Q 38 62 32 84 M 96 38 Q 94 66 101 98 M 88 38 Q 88 62 94 84" stroke="#e8749b" strokeWidth="2" fill="none" strokeLinecap="round" />
      <Rod d="M 18 33 H 108" color="#ffcf5c" w={3} />
    </>
  ) },
  'rug-round': { box: '80 224 200 100', Art: () => (
    <>
      <Shape d={oval(180, 274, 96, 21)} fill="#ff9fc0" />
      <path d={oval(180, 274, 78, 16)} fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="9 7" />
      <path d={oval(180, 274, 52, 10.5)} fill="#ffd3e2" />
    </>
  ) },
  'rug-rainbow': { box: '80 224 200 100', Art: () => (
    <>
      {['#ff7a7a', '#ffb35c', '#ffe27a', '#8fdc8a', '#7fd0f5', '#b3a6f7'].map((c, i) =>
        i ? <path key={c} d={oval(180, 274, 100 - i * 15, 22 - i * 3.2)} fill={c} /> : <Shape key={c} d={oval(180, 274, 100, 22)} fill={c} />)}
    </>
  ) },
  lamp: { box: '140 -8 80 80', Art: () => (
    <>
      <path d="M 180 0 V 24" stroke={INK} strokeWidth="3.4" />
      <path d="M 158 50 L 118 118 H 242 L 202 50 z" fill="#fff3b0" opacity="0.4" />
      <Shape d={oval(180, 51, 9, 8)} fill="#fff3b0" w={2.2} />
      <Shape d="M 168 22 H 192 L 206 50 H 154 z" fill="#ff8f5a" />
    </>
  ) },
  chandelier: { box: '126 -6 108 84', Art: () => (
    <>
      <path d="M 180 0 V 22" stroke={INK} strokeWidth="3.4" />
      <Rod d="M 180 22 V 48 M 138 42 Q 142 60 180 58 Q 218 60 222 42 M 159 40 Q 160 56 180 56 Q 200 56 201 40" color="#ffcf5c" w={3} />
      {[138, 159, 201, 222].map((x) => (
        <g key={x}>
          <Shape d={`M ${x - 3} 30 h 6 v 11 h -6 z`} fill="#fff" w={1.8} />
          <Shape d={`M ${x} 16 Q ${x + 6} 25 ${x} 30 Q ${x - 6} 25 ${x} 16 z`} fill="#ffb35c" w={1.8} />
        </g>
      ))}
      {[150, 180, 210].map((x) => <Shape key={x} d={`M ${x} 60 l 4 7 l -4 6 l -4 -6 z`} fill="#bfeaff" w={1.8} />)}
    </>
  ) },

  /* ------------ phòng ngủ ------------ */
  bed: { box: '0 136 118 104', Art: () => (
    <>
      <Shape d={box(5, 150, 13, 86)} fill="#c98a4b" />
      <Shape d={box(98, 186, 11, 50)} fill="#c98a4b" />
      <Shape d={box(14, 200, 90, 24)} fill="#e0a56a" />
      <Shape d={box(16, 186, 86, 20, 7)} fill="#fff" />
      <Shape d={box(18, 172, 32, 18, 8)} fill="#ffe3ee" />
      <Shape d="M 46 184 Q 74 178 102 186 V 214 H 46 z" fill="#7fa8f0" />
      {[[60, 198], [78, 194], [92, 204]].map(([x, y]) => <path key={x} d={starPath(x, y, 5)} fill="#ffe27a" />)}
    </>
  ) },
  wardrobe: { box: '254 104 100 136', Art: () => (
    <>
      <Rod d="M 270 230 V 236 M 338 230 V 236" color="#a86a35" w={5} />
      <Shape d={box(262, 118, 84, 112)} fill="#e0a56a" />
      <Shape d={box(257, 110, 94, 12)} fill="#c98a4b" />
      <Shape d={box(268, 128, 33, 94, 4)} fill="#f5c792" w={2} />
      <Shape d={box(307, 128, 33, 94, 4)} fill="#f5c792" w={2} />
      <circle cx="296" cy="176" r="3" fill={INK} /><circle cx="312" cy="176" r="3" fill={INK} />
      <path d="M 284 146 c -4 -6 -12 -1 -6 5 l 6 6 l 6 -6 c 6 -6 -2 -11 -6 -5 z M 323 146 c -4 -6 -12 -1 -6 5 l 6 6 l 6 -6 c 6 -6 -2 -11 -6 -5 z" fill="#ff9fc0" />
    </>
  ) },
  bookshelf: { box: '254 108 100 132', Art: () => (
    <>
      <Shape d={box(262, 114, 84, 122)} fill="#c98a4b" />
      <path d="M 268 120 H 340 V 150 H 268 z M 268 157 H 340 V 187 H 268 z M 268 194 H 340 V 229 H 268 z" fill="#8f5a2c" />
      {[[270, 150, 0], [270, 187, 2], [270, 229, 4]].map(([x0, y, k]) => range(6).map((i) => (
        <Shape key={`${y}-${i}`} d={`M ${x0 + i * 11} ${y} v ${-(20 + ((i + k) % 3) * 3)} h 9 v ${20 + ((i + k) % 3) * 3} z`} fill={['#ff7a7a', '#ffe27a', '#7fd0f5', '#8fdc8a', '#b3a6f7', '#ffb35c'][(i + k) % 6]} w={1.6} />
      )))}
    </>
  ) },
  picture: { box: '258 30 84 72', Art: () => (
    <>
      <Shape d={box(266, 38, 68, 56)} fill="#ffcf5c" />
      <path d="M 273 45 H 327 V 87 H 273 z" fill="#bfe9ff" />
      <circle cx="315" cy="57" r="6" fill="#ff9640" />
      <path d="M 273 87 L 290 60 L 304 80 L 312 70 L 327 87 z" fill="#6bbf59" />
      <path d="M 273 45 H 327 V 87 H 273 z" fill="none" stroke={INK} strokeWidth="2" />
    </>
  ) },

  /* ------------ nhà tắm ------------ */
  bathtub: { box: '0 150 118 90', Art: () => (
    <>
      <Rod d="M 101 194 V 172 Q 101 164 93 164 H 88 V 170" color="#c9d6e2" />
      {[[24, 190, 8], [38, 184, 11], [54, 189, 9], [69, 186, 9]].map(([x, y, r]) => <Shape key={x} d={oval(x, y, r, r)} fill="#fff" line="#8fc6e8" w={2} />)}
      <Shape d="M 24 226 l -4 10 h 9 l 2 -8 z M 90 226 l 4 10 h -9 l -2 -8 z" fill="#ffcf5c" w={2.2} />
      <Shape d="M 10 194 H 106 Q 104 230 86 230 H 30 Q 12 230 10 194 z" fill="#ffffff" />
      <path d="M 18 212 Q 24 225 36 226 H 82 Q 94 224 99 210 Q 84 220 58 220 Q 32 220 18 212 z" fill="#cfe3f0" />
      <Shape d={box(5, 190, 106, 9, 4)} fill="#d8f1ff" />
    </>
  ) },
  washer: { box: '258 144 92 96', Art: () => (
    <>
      <Shape d={box(266, 152, 76, 84, 7)} fill="#ffffff" />
      <path d="M 269 168 H 339" stroke={INK} strokeWidth="2.2" />
      <circle cx="278" cy="160" r="3.4" fill="#ff7a7a" /><circle cx="289" cy="160" r="3.4" fill="#ffd84d" />
      <Shape d={box(306, 156, 28, 8, 3)} fill="#a9daf5" w={1.8} />
      <Shape d={oval(304, 201, 25, 25)} fill="#c9d6e2" />
      <Shape d={oval(304, 201, 18, 18)} fill="#8fd3f5" w={2.2} />
      <path d="M 291 204 q 6 -7 13 0 t 13 0 M 296 193 q 4 -5 9 0" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="312" cy="194" r="3" fill="#ff9fc0" />
    </>
  ) },
  mirror: { box: '262 26 76 84', Art: () => (
    <>
      <Shape d={oval(300, 68, 29, 35)} fill="#ffcf5c" />
      <Shape d={oval(300, 68, 22, 28)} fill="#d8f1ff" w={2} />
      <path d="M 288 72 L 302 50 M 295 80 L 312 54" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </>
  ) },

  /* ------------ bếp ------------ */
  fridge: { box: '6 110 98 130', Art: () => (
    <>
      <Shape d={box(20, 118, 70, 118, 9)} fill="#9be3d3" />
      <path d="M 22 158 H 88" stroke={INK} strokeWidth="2.6" />
      <Rod d="M 79 132 V 146 M 79 170 V 192" color="#fff" w={3} />
      <path d={starPath(38, 138, 7)} fill="#ffe27a" />
      <path d="M 40 186 c -4 -6 -12 -1 -6 5 l 6 6 l 6 -6 c 6 -6 -2 -11 -6 -5 z" fill="#ff7aa2" />
      <Shape d={box(50, 176, 18, 20, 2)} fill="#fff" w={1.6} />
      <path d="M 54 183 h 10 M 54 189 h 7" stroke="#9fb3c8" strokeWidth="1.8" />
    </>
  ) },
  oven: { box: '256 128 96 112', Art: () => (
    <>
      <Shape d={box(262, 166, 84, 70, 6)} fill="#ff8f8f" />
      <Shape d={box(258, 158, 92, 11, 4)} fill="#57507a" />
      {[272, 288, 304, 320, 336].map((x) => <circle key={x} cx={x} cy="177" r="3" fill="#ffe27a" stroke={INK} strokeWidth="1.4" />)}
      <Shape d={box(272, 187, 64, 40, 5)} fill="#ffd27a" />
      <Shape d="M 288 220 h 32 l -4 -10 h -24 z" fill="#c98a4b" w={2} />
      <Shape d="M 290 210 q 2 -12 14 -12 q 12 0 14 12 z" fill="#fff3e0" w={2} />
      <circle cx="304" cy="198" r="3" fill="#ff5f6d" />
      <Shape d="M 280 142 H 316 V 154 Q 316 158 312 158 H 284 Q 280 158 280 154 z" fill="#7fd0f5" />
      <Rod d="M 317 147 H 336" color="#57507a" w={3} />
      <Shape d="M 278 138 h 40 v 5 h -40 z" fill="#4fb4e8" w={2} />
    </>
  ) },
  clock: { box: '262 28 76 76', Art: () => (
    <>
      <Shape d={oval(300, 66, 30, 30)} fill="#4fb4e8" />
      <Shape d={oval(300, 66, 23, 23)} fill="#fff" w={2} />
      {range(12).map((i) => <path key={i} d="M 300 46.5 v 4" stroke={INK} strokeWidth={i % 3 ? 1.4 : 2.6} transform={`rotate(${i * 30} 300 66)`} />)}
      <path d="M 300 66 V 52 M 300 66 V 57" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M 300 66 L 300 50" stroke="#ff6b6b" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="300" cy="66" r="3" fill={INK} />
    </>
  ) },

  /* ------------ vệ sinh ------------ */
  cupboard: { box: '4 126 102 114', Art: () => (
    <>
      {[[34, 151], [56, 151], [45, 136]].map(([x, y]) => (
        <g key={`${x}${y}`}><Shape d={oval(x, y, 11, 8.5)} fill="#fff" w={2.2} /><Shape d={oval(x, y, 3.6, 3)} fill="#d9b48a" w={1.6} /></g>
      ))}
      <Shape d={box(14, 164, 82, 72)} fill="#8fc7f0" />
      <Shape d={box(10, 158, 90, 10, 4)} fill="#5f9fd6" />
      <Shape d={box(20, 174, 33, 55, 4)} fill="#bfe0f7" w={2} />
      <Shape d={box(57, 174, 33, 55, 4)} fill="#bfe0f7" w={2} />
      <circle cx="47" cy="201" r="3" fill="#ffcf5c" stroke={INK} strokeWidth="1.4" /><circle cx="63" cy="201" r="3" fill="#ffcf5c" stroke={INK} strokeWidth="1.4" />
    </>
  ) },
  plant: { box: '250 116 104 124', Art: () => (
    <>
      {[[-52, 1], [-24, 1.15], [0, 1.25], [24, 1.15], [52, 1]].map(([a, k]) => (
        <g key={a} transform={`rotate(${a} 302 200) translate(302 200) scale(${k})`}>
          <Shape d="M 0 4 C -17 -18 -13 -46 0 -60 C 13 -46 17 -18 0 4 z" fill={a % 48 ? '#6bbf59' : '#8fdc8a'} />
          <path d="M 0 0 V -46" stroke="#3f8f3c" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      <Shape d="M 280 204 H 324 L 318 236 H 286 z" fill="#ff8f5a" />
      <Shape d={box(275, 196, 54, 11, 4)} fill="#ffb07a" />
    </>
  ) },
  towel: { box: '258 32 84 78', Art: () => (
    <>
      <Rod d="M 266 44 H 334" color="#c9d6e2" w={4} />
      <Shape d="M 278 42 H 322 V 102 H 278 z" fill="#ffe27a" />
      <path d="M 280 82 H 320 M 280 90 H 320" stroke="#ff9640" strokeWidth="4" />
      <Blossom x={300} y={62} r={5.5} color="#ff9fc0" />
    </>
  ) },

  /* ------------ sân chơi ------------ */
  tree: { box: '-6 78 124 160', Art: () => (
    <>
      <Shape d="M 46 236 Q 52 200 46 168 H 68 Q 62 200 70 236 z" fill="#b9753f" />
      <Shape d="M 24 178 C -4 176 0 142 18 138 C 14 108 46 92 62 108 C 88 96 112 120 98 142 C 116 156 104 182 84 178 C 72 192 40 192 24 178 z" fill="#6bbf59" />
      <path d="M 26 146 q 4 -20 22 -24" stroke="#a5e39a" strokeWidth="5" fill="none" strokeLinecap="round" />
      {[[34, 162], [58, 136], [80, 160], [84, 130], [56, 172]].map(([x, y]) => (
        <g key={`${x}${y}`}><Shape d={oval(x, y, 6.5, 6.5)} fill="#ff5f5f" w={2} /><path d={`M ${x} ${y - 6} q 1 -4 4 -5`} stroke={INK} strokeWidth="2" fill="none" /></g>
      ))}
    </>
  ) },
  fountain: { box: '0 118 120 122', Art: () => (
    <>
      <path d="M 58 146 Q 36 116 26 206 M 58 146 Q 80 116 90 206 M 58 146 Q 48 126 42 170 M 58 146 Q 68 126 74 170" stroke="#6cc5f2" strokeWidth="4" fill="none" strokeLinecap="round" />
      <Shape d="M 51 172 H 65 L 68 212 H 48 z" fill="#dfe6ee" />
      <Shape d="M 32 168 H 84 Q 80 183 58 183 Q 36 183 32 168 z" fill="#eef3f8" />
      <Shape d="M 53 148 H 63 V 168 H 53 z" fill="#dfe6ee" />
      <Shape d={oval(58, 210, 50, 9)} fill="#8fd3f5" />
      <Shape d="M 8 210 Q 58 226 108 210 V 226 Q 58 246 8 226 z" fill="#eef3f8" />
    </>
  ) },
  tent: { box: '246 118 110 122', Art: () => (
    <>
      <path d="M 302 140 V 124" stroke={INK} strokeWidth="3" />
      <Shape d="M 302 122 L 320 128 L 302 134 z" fill="#ff7aa2" w={2} />
      <Shape d="M 302 138 L 350 236 H 254 z" fill="#ffd84d" />
      <path d="M 302 140 L 288 235 H 272 z M 302 140 L 316 235 H 332 z" fill="#ff8f5a" />
      <Shape d="M 302 172 Q 298 210 284 236 H 320 Q 306 210 302 172 z" fill="#57507a" w={2.2} />
      <Shape d="M 302 138 L 350 236 H 254 z" fill="none" />
    </>
  ) },
  fence: { box: '0 170 100 66', Art: () => (
    <>
      <Shape d="M -6 194 H 366 V 200 H -6 z M -6 211 H 366 V 217 H -6 z" fill="#ffffff" w={2} />
      {range(16).map((i) => <Shape key={i} d={`M ${i * 24 - 6} 224 V 186 l 7 -8 l 7 8 V 224 z`} fill="#ffffff" w={2} />)}
    </>
  ) },
  rainbow: { box: '20 20 320 190', Art: () => (
    <>
      {['#ff7a7a', '#ffb35c', '#ffe27a', '#8fdc8a', '#7fd0f5', '#b3a6f7'].map((c, i) => (
        <path key={c} d={`M ${34 + i * 10} 206 A ${146 - i * 10} ${166 - i * 10} 0 0 1 ${326 - i * 10} 206`} fill="none" stroke={c} strokeWidth="11" />
      ))}
    </>
  ) },
};

/** Màu tường và sàn lúc chưa trang trí. */
const PAINT: Record<HomeRoom, [wall: string, floor: string]> = {
  kitchen: ['#ffe6b0', '#f3c98f'],
  bathroom: ['#c4ecfa', '#a3d3ea'],
  toilet: ['#d9f5cf', '#b2dda6'],
  bedroom: ['#dcd6fb', '#c2b1ea'],
  playground: ['#bfeaff', '#9adf7f'],
};

function Garden({ children }: { children: (slot: DecorSlot) => ReactNode }) {
  return (
    <>
      <path d={`M 0 0 H ${W} V ${H} H 0 z`} fill={PAINT.playground[0]} />
      <circle cx="318" cy="52" r="20" fill="#ffe27a" stroke="#ffc94d" strokeWidth="4" />
      {children('art')}
      {[[52, 58], [232, 40]].map(([x, y]) => <path key={x} d={`${oval(x, y, 18, 12)} ${oval(x + 20, y - 7, 17, 14)} ${oval(x + 40, y, 17, 11)}`} fill="#fff" opacity="0.95" />)}
      <path d={`M 0 200 Q 90 168 180 198 Q 270 170 360 200 V ${H} H 0 z`} fill="#86d070" />
      <path d={`M 0 218 Q 180 200 360 218 V ${H} H 0 z`} fill={PAINT.playground[1]} />
      {[[28, 262], [118, 288], [246, 286], [330, 264]].map(([x, y]) => <path key={x} d={`M ${x} ${y} l -3 -8 M ${x} ${y} v -10 M ${x} ${y} l 3 -8`} stroke="#5fae5c" strokeWidth="2.4" strokeLinecap="round" />)}
      {children('floor')}
    </>
  );
}

function Indoors({ room, children }: { room: HomeRoom; children: (slot: DecorSlot) => ReactNode }) {
  const [wall, floor] = PAINT[room];
  return (
    <>
      <path d={`M 0 0 H ${W} V ${FLOOR} H 0 z`} fill={wall} />
      {children('wall')}
      <path d={`M 0 ${FLOOR} H ${W} V ${H} H 0 z`} fill={floor} />
      {children('floor')}
      <path d={`M 0 ${FLOOR - 9} H ${W} V ${FLOOR} H 0 z`} fill="#fff" stroke={INK} strokeWidth="1.8" />
      {/* cửa sổ có sẵn, rèm thì mua */}
      <Shape d={box(26, 38, 74, 62)} fill="#ffffff" />
      <path d="M 33 45 H 93 V 93 H 33 z" fill="#a5e0fb" />
      <circle cx="80" cy="58" r="7" fill="#ffe27a" />
      <path d={`${oval(46, 72, 8, 5)} ${oval(55, 69, 8, 7)} ${oval(64, 73, 7, 4.6)}`} fill="#fff" />
      <path d="M 33 93 V 87 Q 63 77 93 87 V 93 z" fill="#8fdc8a" />
      <path d="M 63 45 V 93 M 33 68 H 93" stroke="#fff" strokeWidth="4" />
      <path d="M 33 45 H 93 V 93 H 33 z" fill="none" stroke={INK} strokeWidth="1.8" />
      {children('window')}
      {children('art')}
      {children('lamp')}
    </>
  );
}

/** Căn phòng với những món bé đã bày. Vẽ lại khi bày đồ thôi, không theo từng nhịp của thú. */
export const RoomBackdrop = memo(function RoomBackdrop({ room, placed = {} }: { room: HomeRoom; placed?: RoomDecor }) {
  const at = (slot: DecorSlot) => {
    const id = placed[slot];
    const Item = id ? DECOR_ART[id]?.Art : undefined;
    return Item && <g key={slot} data-decor={id}><Item /></g>;
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden data-room={room}>
      {room === 'playground' ? <Garden>{at}</Garden> : <Indoors room={room}>{at}</Indoors>}
      {at('rug')}
      {at('left')}
      {at('right')}
    </svg>
  );
});

export function DecorIcon({ id, size = 58 }: { id: string; size?: number }) {
  const a = DECOR_ART[id];
  if (!a || !decorOf(id)) return null;
  return (
    <svg viewBox={a.box} width={size} height={size} aria-hidden className="rounded-xl">
      <a.Art />
    </svg>
  );
}
