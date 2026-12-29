import type { ReactNode } from 'react';
import { Rod } from './petItemScenes';
import { INK, Shape, oval } from './petParts';
import { Blossom, FLOOR, W, H, box, range, starPath, wallGrid } from './decorShapes';

/** Đợt đồ trang trí thứ hai. Cùng khung 360×300 và cùng quy ước với petDecorArt. */
export const MORE_ART: Record<string, { box: string; Art: () => ReactNode }> = {
  /* ------------ mọi phòng trong nhà ------------ */
  'wp-clouds': { box: '20 20 100 100', Art: () => (
    <>
      <path d={`M 0 0 H ${W} V ${FLOOR} H 0 z`} fill="#bfe6fb" />
      {wallGrid.filter((_, i) => i % 2 === 0).map(([x, y]) => <path key={`${x}-${y}`} d={`${oval(x, y, 10, 6)} ${oval(x + 10, y - 4, 10, 8)} ${oval(x + 20, y, 9, 6)}`} fill="#fff" />)}
    </>
  ) },
  'wp-dots': { box: '20 20 100 100', Art: () => (
    <>
      <path d={`M 0 0 H ${W} V ${FLOOR} H 0 z`} fill="#fff1c9" />
      {wallGrid.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" fill={['#ff9f9f', '#8fd3f5', '#a5e39a'][i % 3]} />)}
    </>
  ) },
  'fl-carpet': { box: '0 210 90 90', Art: () => (
    <>
      <path d={`M 0 ${FLOOR} H ${W} V ${H} H 0 z`} fill="#b3a6f7" />
      {range(4).flatMap((r) => range(13).map((c) => <path key={`${r}-${c}`} d={`M ${c * 30 + (r % 2 ? 15 : 0)} ${FLOOR + 14 + r * 22} l 4 5 l 4 -5`} stroke="#8b7be8" strokeWidth="2.6" fill="none" strokeLinecap="round" />))}
    </>
  ) },
  blinds: { box: '18 28 90 82', Art: () => (
    <>
      {range(5).map((i) => <Shape key={i} d={box(29, 42 + i * 8, 68, 6, 2)} fill="#ffe3b0" w={1.8} />)}
      <Shape d={box(24, 32, 78, 9, 4)} fill="#ff9f5a" />
      <path d="M 92 82 V 98" stroke={INK} strokeWidth="2" /><circle cx="92" cy="100" r="3.4" fill="#ff7a7a" stroke={INK} strokeWidth="1.6" />
    </>
  ) },
  'rug-star': { box: '80 224 200 100', Art: () => (
    <g transform="translate(180 274) scale(1 .26)">
      <path d={starPath(0, 0, 104, 0.68)} fill="#ffd84d" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <path d={starPath(0, 0, 74, 0.68)} fill="#fff3b0" />
    </g>
  ) },
  lantern: { box: '136 -8 88 88', Art: () => (
    <>
      <path d="M 180 0 V 14 M 180 58 V 72" stroke={INK} strokeWidth="3" />
      <Shape d={oval(180, 36, 28, 22)} fill="#ff6b6b" />
      <path d="M 180 14 V 58 M 168 16 Q 156 36 168 56 M 192 16 Q 204 36 192 56" stroke="#c94545" strokeWidth="2.2" fill="none" />
      <Shape d={box(168, 10, 24, 7, 2)} fill="#ffcf5c" w={2} /><Shape d={box(168, 55, 24, 7, 2)} fill="#ffcf5c" w={2} />
    </>
  ) },
  xmastree: { box: '246 88 108 152', Art: () => (
    <>
      <Shape d={box(292, 214, 18, 22, 2)} fill="#b9753f" />
      <Shape d="M 301 160 L 348 218 H 254 z" fill="#4fae5c" /><Shape d="M 301 132 L 340 184 H 262 z" fill="#5fc46b" /><Shape d="M 301 106 L 330 152 H 272 z" fill="#7ddc8c" />
      {[[290, 142, '#ff6b6b'], [311, 146, '#ffd84d'], [280, 174, '#7fd0f5'], [304, 172, '#ff9fc0'], [324, 176, '#ff6b6b'], [272, 208, '#ffd84d'], [296, 204, '#ff6b6b'], [326, 208, '#b3a6f7']].map(([x, y, c]) => <circle key={`${x}`} cx={x} cy={y} r="4.6" fill={String(c)} stroke={INK} strokeWidth="1.6" />)}
      <Shape d={starPath(301, 104, 11)} fill="#ffe27a" w={2} />
    </>
  ) },
  robot: { box: '276 222 80 74', Art: () => (
    <>
      <path d="M 316 236 V 228" stroke={INK} strokeWidth="2.6" /><circle cx="316" cy="227" r="3.4" fill="#ff6b6b" stroke={INK} strokeWidth="1.6" />
      <Rod d="M 298 268 L 290 276 M 334 268 L 342 276" color="#9fb3c8" w={3} />
      <Shape d={box(303, 280, 10, 11, 2)} fill="#57507a" w={2} /><Shape d={box(319, 280, 10, 11, 2)} fill="#57507a" w={2} />
      <Shape d={box(300, 260, 32, 23, 4)} fill="#7fd0f5" /><Shape d={box(298, 236, 36, 24, 6)} fill="#d8e4ee" />
      <circle cx="308" cy="247" r="3.6" fill={INK} /><circle cx="324" cy="247" r="3.6" fill={INK} />
      <path d="M 311 254 h 10" stroke={INK} strokeWidth="2" strokeLinecap="round" /><path d={starPath(316, 271, 6)} fill="#ffe27a" />
    </>
  ) },

  /* ------------ phòng ngủ ------------ */
  bunkbed: { box: '0 114 118 126', Art: () => (
    <>
      {[128, 188].map((y, i) => (
        <g key={y}>
          <Shape d={box(12, y + 16, 92, 14, 3)} fill="#e0a56a" /><Shape d={box(14, y + 5, 88, 13, 5)} fill="#fff" w={2} />
          <Shape d={box(16, y - 4, 26, 13, 6)} fill="#ffe3ee" w={2} /><Shape d={`M 42 ${y + 3} Q 72 ${y - 2} 102 ${y + 4} V ${y + 20} H 42 z`} fill={i ? '#7ddc8c' : '#ff9fc0'} w={2.2} />
        </g>
      ))}
      <Rod d="M 11 122 V 234 M 105 122 V 234" color="#c98a4b" w={5} />
      <Rod d="M 78 142 V 234 M 94 142 V 234 M 79 164 H 93 M 79 182 H 93 M 79 200 H 93 M 79 218 H 93" color="#ffcf5c" w={2.6} />
    </>
  ) },
  desk: { box: '252 134 104 106', Art: () => (
    <>
      <Rod d="M 268 188 V 234" color="#c98a4b" w={5} /><Shape d={box(306, 186, 38, 48, 3)} fill="#e0a56a" />
      <path d="M 308 209 H 342" stroke={INK} strokeWidth="2" /><circle cx="325" cy="198" r="2.6" fill={INK} /><circle cx="325" cy="221" r="2.6" fill={INK} />
      <Shape d={box(258, 179, 92, 10, 3)} fill="#c98a4b" />
      <Rod d="M 276 177 V 160 L 288 148" color="#ff7a7a" w={3} /><Shape d="M 282 140 L 300 150 L 292 162 L 278 152 z" fill="#ff7a7a" w={2.2} />
      <Shape d={box(308, 170, 34, 9, 2)} fill="#7fd0f5" w={2} /><Shape d={box(311, 161, 28, 9, 2)} fill="#ffe27a" w={2} /><Shape d={box(309, 152, 30, 9, 2)} fill="#8fdc8a" w={2} />
    </>
  ) },
  map: { box: '256 32 88 72', Art: () => (
    <>
      <Shape d="M 264 42 L 288 36 L 312 42 L 336 36 V 92 L 312 98 L 288 92 L 264 98 z" fill="#bfe9ff" />
      <path d="M 270 54 q 10 -8 15 0 q 2 10 -6 12 q -10 2 -9 -12 z M 292 62 q 8 -14 17 -6 q 4 14 -6 22 q -12 2 -11 -16 z M 317 50 q 10 -6 13 2 q 0 14 -8 12 q -8 -4 -5 -14 z M 274 80 q 7 -6 10 2 q -4 8 -10 -2 z" fill="#8fdc8a" />
      <path d="M 288 36 V 92 M 312 42 V 98" stroke={INK} strokeWidth="1.6" opacity=".5" /><path d="M 276 60 Q 298 84 322 58" stroke="#ff6b6b" strokeWidth="2.4" strokeDasharray="4 4" fill="none" />
    </>
  ) },
  toybox: { box: '2 228 84 70', Art: () => (
    <>
      <Shape d={oval(28, 252, 11, 11)} fill="#ff7a7a" /><path d="M 18 250 q 10 6 20 0" stroke="#fff" strokeWidth="3" fill="none" />
      <Shape d={box(42, 238, 18, 22, 2)} fill="#ffe27a" /><text x="51" y="254" fontSize="14" fontWeight="900" textAnchor="middle" fill={INK}>A</text>
      <Shape d="M 64 260 l 4 -20 l 8 3 l -4 18 z" fill="#8fdc8a" w={2} />
      <Shape d={box(12, 258, 66, 32, 4)} fill="#8b7be8" /><Shape d={box(8, 254, 74, 9, 3)} fill="#b3a6f7" /><path d={starPath(45, 276, 9)} fill="#ffe27a" />
    </>
  ) },
  globe: { box: '278 222 76 76', Art: () => (
    <>
      <Shape d="M 298 290 Q 316 278 334 290 z" fill="#c98a4b" /><Rod d="M 316 284 V 274 M 298 236 Q 286 258 304 272 Q 322 280 336 266" color="#ffcf5c" w={3} />
      <Shape d={oval(317, 250, 20, 20)} fill="#7fd0f5" />
      <path d="M 304 242 q 8 -10 14 -4 q 2 10 -6 14 q -8 0 -8 -10 z M 320 254 q 10 -6 13 0 q -4 12 -12 10 q -4 -4 -1 -10 z" fill="#7ddc8c" />
    </>
  ) },

  /* ------------ nhà tắm ------------ */
  shower: { box: '2 104 112 136', Art: () => (
    <>
      <Shape d={box(14, 112, 84, 118, 5)} fill="#e2f6ff" />
      <Rod d="M 28 210 V 130 Q 28 122 36 122 H 52 V 128" color="#c9d6e2" w={3} /><Shape d="M 40 138 Q 42 128 52 128 Q 62 128 64 138 z" fill="#9fb3c8" />
      {range(4).map((i) => <path key={i} d={`M ${43 + i * 6} ${146 + (i % 2) * 6} v 10 m 0 14 v 10 m 0 14 v 8`} stroke="#4fb4e8" strokeWidth="2.6" strokeLinecap="round" />)}
      <path d="M 74 124 V 218 M 82 134 V 176" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><Rod d="M 91 160 V 184" color="#ffcf5c" w={3} /><Shape d={box(8, 226, 96, 11, 4)} fill="#fff" />
    </>
  ) },
  sink: { box: '254 132 98 108', Art: () => (
    <>
      <Shape d="M 292 188 H 314 L 319 236 H 287 z" fill="#eef3f8" /><Rod d="M 303 176 V 156 Q 303 148 295 148 H 288 V 156" color="#c9d6e2" w={4} />
      <Shape d="M 262 176 H 344 Q 341 202 318 204 H 288 Q 265 202 262 176 z" fill="#fff" /><Shape d={box(258, 171, 90, 9, 4)} fill="#d8f1ff" />
      <Shape d={box(320, 152, 14, 19, 3)} fill="#ff9fc0" w={2} /><Shape d={box(324, 145, 6, 8, 1)} fill="#fff" w={1.8} />
    </>
  ) },
  shelf: { box: '256 34 90 72', Art: () => (
    <>
      <Shape d={box(268, 56, 13, 26, 3)} fill="#8fdc8a" w={2} /><Shape d={box(271, 49, 7, 8, 1)} fill="#fff" w={1.8} /><Shape d={box(286, 62, 15, 20, 3)} fill="#ffb35c" w={2} />
      <Shape d={box(306, 74, 28, 8, 3)} fill="#ff9fc0" w={2} /><Shape d={box(307, 66, 26, 8, 3)} fill="#fff" w={2} /><Shape d={box(308, 58, 24, 8, 3)} fill="#7fd0f5" w={2} />
      <Shape d={box(262, 82, 78, 8, 3)} fill="#c98a4b" /><path d="M 274 91 v 8 M 328 91 v 8" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
    </>
  ) },
  basket: { box: '4 226 80 72', Art: () => (
    <>
      <Shape d="M 20 254 Q 24 234 38 244 Q 48 232 56 244 Q 68 238 68 254 z" fill="#7fd0f5" /><path d="M 38 244 q 4 6 2 10 M 56 244 q -4 6 -1 10" stroke={INK} strokeWidth="1.8" fill="none" />
      <Shape d="M 14 254 H 74 L 67 290 H 21 z" fill="#e6b27a" />
      <path d="M 18 264 H 70 M 20 274 H 68 M 22 283 H 66 M 30 256 L 33 288 M 44 256 V 288 M 58 256 L 55 288" stroke="#a86a35" strokeWidth="2" /><Shape d={box(10, 250, 68, 8, 4)} fill="#f5c792" />
    </>
  ) },
  duck: { box: '280 228 72 70', Art: () => (
    <>
      <Shape d="M 290 268 Q 286 258 296 262 Q 304 266 312 262 Q 338 262 340 276 Q 338 290 314 290 Q 292 290 290 268 z" fill="#ffd84d" />
      <Shape d={oval(324, 250, 14, 13)} fill="#ffd84d" /><Shape d="M 336 249 l 11 3 l -10 5 z" fill="#ff9640" w={2} /><circle cx="328" cy="247" r="2.6" fill={INK} />
      <path d="M 302 273 Q 312 284 322 273" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </>
  ) },

  /* ------------ bếp ------------ */
  table: { box: '0 140 116 100', Art: () => (
    <>
      <Rod d="M 22 196 V 234 M 92 196 V 234" color="#c98a4b" w={5} />
      <Shape d="M 34 186 q 2 -22 22 -22 q 20 0 22 22 z" fill="#fff3e0" /><path d="M 36 180 q 6 6 10 0 q 6 6 10 0 q 6 6 10 0 q 5 5 10 0" stroke="#ff9fc0" strokeWidth="5" fill="none" /><circle cx="56" cy="160" r="5" fill="#ff5f6d" stroke={INK} strokeWidth="2" />
      <Shape d={box(28, 184, 56, 6, 3)} fill="#d8f1ff" w={2} />
      <Shape d="M 8 190 H 106 L 101 210 l -10 -5 l -11 6 l -11 -6 l -12 6 l -12 -6 l -11 6 l -11 -6 l -10 5 z" fill="#ff8f8f" />
    </>
  ) },
  microwave: { box: '252 134 104 106', Art: () => (
    <>
      <Shape d={box(262, 186, 84, 50, 4)} fill="#ffe3b0" /><path d="M 304 192 V 232" stroke={INK} strokeWidth="2.2" /><circle cx="296" cy="211" r="2.8" fill={INK} /><circle cx="312" cy="211" r="2.8" fill={INK} />
      <Shape d={box(257, 179, 94, 9, 3)} fill="#c98a4b" />
      <Shape d={box(267, 143, 74, 36, 5)} fill="#d8e4ee" /><Shape d={box(273, 149, 45, 24, 3)} fill="#57507a" w={2} /><path d="M 283 168 h 24 q 0 -12 -12 -12 q -12 0 -12 12 z" fill="#ffd27a" />
      <circle cx="330" cy="154" r="4" fill="#ff7a7a" stroke={INK} strokeWidth="1.6" /><circle cx="330" cy="167" r="4" fill="#8fdc8a" stroke={INK} strokeWidth="1.6" />
    </>
  ) },
  pans: { box: '254 34 92 74', Art: () => (
    <>
      <Rod d="M 260 42 H 340" color="#c98a4b" w={4} />
      <Rod d="M 275 45 V 68 M 303 45 V 60 M 329 45 V 68" color="#57507a" w={2.4} />
      <Shape d={oval(275, 82, 14, 14)} fill="#ff8f5a" /><path d={oval(275, 82, 8, 8)} fill="#ffb07a" /><Shape d={oval(303, 71, 11, 11)} fill="#7fd0f5" /><path d={oval(303, 71, 6, 6)} fill="#bfeaff" /><Shape d={oval(329, 82, 13, 13)} fill="#8fdc8a" /><path d={oval(329, 82, 7, 7)} fill="#c8f2c4" />
    </>
  ) },
  fruit: { box: '4 226 80 72', Art: () => (
    <>
      <Shape d="M 18 262 Q 14 240 28 234 Q 24 250 38 262 z" fill="#ffe27a" />
      <Shape d={oval(37, 254, 11, 11)} fill="#ff6b6b" /><Shape d={oval(58, 254, 11, 11)} fill="#ffa040" /><path d="M 37 243 q 1 -5 5 -6" stroke={INK} strokeWidth="2.2" fill="none" />
      {[[47, 242], [54, 238], [51, 247]].map(([x, y]) => <circle key={y} cx={x} cy={y} r="4.6" fill="#b3a6f7" stroke={INK} strokeWidth="1.6" />)}
      <Shape d="M 10 262 H 78 Q 74 290 56 290 H 32 Q 14 290 10 262 z" fill="#e0a56a" /><path d="M 16 272 H 72 M 22 281 H 66" stroke="#a86a35" strokeWidth="2.4" />
    </>
  ) },
  bin: { box: '282 222 68 74', Art: () => (
    <>
      <Shape d="M 296 246 H 336 L 332 290 H 300 z" fill="#7ddc8c" /><path d="M 308 254 L 309 282 M 324 254 L 323 282" stroke="#3f9f55" strokeWidth="2.6" strokeLinecap="round" />
      <Shape d={box(291, 238, 50, 9, 4)} fill="#5fc46b" /><Shape d={box(309, 231, 14, 8, 3)} fill="#5fc46b" w={2.2} />
    </>
  ) },

  /* ------------ vệ sinh ------------ */
  fishtank: { box: '2 134 108 106', Art: () => (
    <>
      <Shape d={box(16, 200, 80, 36, 4)} fill="#c98a4b" /><path d="M 56 204 V 232" stroke={INK} strokeWidth="2.2" />
      <Shape d={box(12, 144, 88, 56, 5)} fill="#8fd8f8" /><path d="M 15 188 Q 56 180 97 188 V 197 H 15 z" fill="#ffe0a0" />
      <path d="M 26 190 q -5 -10 0 -18 q 5 -8 0 -16 M 88 190 q 5 -10 0 -20" stroke="#3fa85a" strokeWidth="4" fill="none" strokeLinecap="round" />
      <Shape d="M 58 168 q -14 -12 -22 0 q 8 12 22 0 l 8 -7 v 14 z" fill="#ff9640" w={2} /><circle cx="43" cy="167" r="1.8" fill={INK} /><Shape d="M 74 180 q 8 -7 13 0 q -5 7 -13 0 l -5 -4 v 8 z" fill="#ff9fc0" w={1.6} />
      <circle cx="34" cy="154" r="2.6" fill="#fff" /><circle cx="76" cy="156" r="3" fill="#fff" />
    </>
  ) },
  umbrella: { box: '256 116 96 124', Art: () => (
    <>
      <Rod d="M 304 162 V 212" color="#c98a4b" w={3} /><Shape d="M 264 168 Q 268 126 304 124 Q 340 126 344 168 q -10 -9 -20 0 q -10 -9 -20 0 q -10 -9 -20 0 q -10 -9 -20 0 z" fill="#ff7aa2" />
      <path d="M 304 126 Q 288 142 284 166 M 304 126 Q 320 142 324 166" stroke={INK} strokeWidth="1.8" fill="none" /><path d="M 304 124 v -5" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      <Shape d="M 286 206 H 322 L 319 236 H 289 z" fill="#7fd0f5" /><path d="M 289 216 H 320" stroke="#fff" strokeWidth="4" />
    </>
  ) },
  poster: { box: '260 30 80 78', Art: () => (
    <>
      <Shape d={box(268, 38, 64, 62, 3)} fill="#fff" /><path d="M 270 41 H 330 V 53 H 270 z" fill="#7fd0f5" />
      <path d="M 288 88 V 72 q 0 -4 3 -4 q 3 0 3 4 v -7 q 0 -4 3 -4 q 3 0 3 4 v -1 q 0 -4 3 -4 q 3 0 3 4 v 5 q 0 -4 3 -4 q 3 0 3 4 v 13 q 0 8 -12 8 q -12 0 -12 -2 z" fill="#ffd9b0" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="279" cy="68" r="4.4" fill="#d8f1ff" stroke="#5fb5e0" strokeWidth="1.6" /><circle cx="322" cy="62" r="3.6" fill="#d8f1ff" stroke="#5fb5e0" strokeWidth="1.6" /><circle cx="321" cy="86" r="5" fill="#d8f1ff" stroke="#5fb5e0" strokeWidth="1.6" />
    </>
  ) },
  stool: { box: '4 226 80 72', Art: () => (
    <>
      <Rod d="M 26 256 L 20 288 M 62 256 L 68 288 M 26 276 H 62" color="#e0a56a" w={4} /><Shape d={oval(44, 252, 30, 9)} fill="#ff8f5a" /><path d={oval(44, 250, 20, 4.6)} fill="#ffb07a" />
    </>
  ) },
  bucket: { box: '278 220 78 78', Art: () => (
    <>
      <path d="M 297 250 Q 316 212 337 250" stroke={INK} strokeWidth="3" fill="none" /><Shape d="M 294 250 H 340 L 334 290 H 300 z" fill="#ffd84d" /><Shape d={oval(317, 250, 23, 6)} fill="#8fd3f5" />
      <path d="M 298 270 H 337" stroke="#ff9640" strokeWidth="4" /><circle cx="308" cy="244" r="5" fill="#fff" stroke="#8fc6e8" strokeWidth="1.6" /><circle cx="318" cy="241" r="6.4" fill="#fff" stroke="#8fc6e8" strokeWidth="1.6" />
    </>
  ) },

  /* ------------ sân chơi ------------ */
  snowman: { box: '0 104 116 136', Art: () => (
    <>
      <Rod d="M 36 178 L 14 162 M 80 178 L 102 160" color="#b9753f" w={2.4} />
      <Shape d={oval(58, 208, 32, 28)} fill="#fff" /><Shape d={oval(58, 168, 24, 21)} fill="#fff" /><Shape d={oval(58, 138, 18, 16)} fill="#fff" />
      <Shape d="M 40 150 Q 58 160 76 150 V 157 Q 58 167 40 157 z M 68 156 l 8 20 h -9 l -6 -18 z" fill="#ff6b6b" w={2} />
      <Shape d={box(38, 122, 40, 6, 2)} fill="#57507a" w={2} /><Shape d={box(46, 106, 24, 17, 2)} fill="#57507a" w={2} />
      <circle cx="51" cy="136" r="2.4" fill={INK} /><circle cx="65" cy="136" r="2.4" fill={INK} /><Shape d="M 58 140 l 13 3 l -13 3 z" fill="#ff9640" w={1.6} /><circle cx="56" cy="176" r="2.6" fill={INK} /><circle cx="57" cy="198" r="2.6" fill={INK} /><circle cx="57" cy="212" r="2.6" fill={INK} />
    </>
  ) },
  playhouse: { box: '244 116 112 124', Art: () => (
    <>
      <Shape d={box(262, 168, 80, 68, 3)} fill="#ffe27a" /><Shape d="M 302 122 L 352 172 H 252 z" fill="#5f8df0" />
      <Shape d="M 288 236 V 208 Q 288 194 301 194 Q 314 194 314 208 V 236 z" fill="#ff7a7a" /><circle cx="309" cy="217" r="2.4" fill={INK} />
      <Shape d={box(321, 184, 15, 16, 2)} fill="#bfeaff" w={2} /><Shape d={box(267, 184, 15, 16, 2)} fill="#bfeaff" w={2} />
      <path d="M 302 144 c -4 -6 -12 -1 -6 5 l 6 6 l 6 -6 c 6 -6 -2 -11 -6 -5 z" fill="#ff9fc0" stroke={INK} strokeWidth="1.8" />
    </>
  ) },
  balloon: { box: '118 14 124 124', Art: () => (
    <>
      <path d="M 160 82 L 170 106 M 200 82 L 190 106" stroke={INK} strokeWidth="2.2" />
      <Shape d="M 180 24 C 214 24 220 54 200 84 H 160 C 140 54 146 24 180 24 z" fill="#ff7a7a" />
      <path d="M 180 25.5 C 160 40 164 66 170 82.5 H 190 C 196 66 200 40 180 25.5 z" fill="#ffe27a" /><path d="M 180 24 C 214 24 220 54 200 84 H 160 C 140 54 146 24 180 24 z" fill="none" stroke={INK} strokeWidth="2.6" />
      <Shape d={box(168, 106, 24, 17, 3)} fill="#c98a4b" />
    </>
  ) },
  hedge: { box: '0 160 100 70', Art: () => (
    <>
      <Shape d={`M -6 226 V 196 ${range(10).map((i) => `Q ${i * 40 + 14} ${166 + (i % 2) * 5} ${i * 40 + 34} 196`).join(' ')} V 226 z`} fill="#5fb865" />
      {range(12).map((i) => <Blossom key={i} x={i * 32 + 8} y={200 + (i % 2) * 12} r={4} color={i % 2 ? '#fff' : '#ff9fc0'} />)}
    </>
  ) },
  roses: { box: '0 226 90 72', Art: () => (
    <>
      {[[20, 256], [45, 248], [70, 256]].map(([x, y], i) => (
        <g key={x}><Rod d={`M ${x} 282 V ${y}`} color="#5fc46b" w={2.4} /><Shape d={`M ${x} 274 q 10 -9 13 0 q -5 7 -13 0 z`} fill="#7ddc8c" w={1.8} /><Shape d={oval(x, y - 4, 10.5, 10.5)} fill={['#ff5f6d', '#ff9fc0', '#ff5f6d'][i]} /><path d={`M ${x - 5} ${y - 4} q 5 -8 9 -1 q 0 7 -6 5 q -3 -3 1 -5`} stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" /></g>
      ))}
      <Shape d={box(6, 280, 78, 12, 4)} fill="#b9753f" />
    </>
  ) },
  pond: { box: '262 226 96 72', Art: () => (
    <>
      <Shape d={oval(311, 278, 41, 14)} fill="#8fd8f8" /><path d="M 288 283 q 6 -4 12 0 M 322 286 q 6 -4 12 0" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <Shape d="M 294 270 Q 302 274 312 268 Q 326 268 324 276 Q 318 284 304 282 Q 294 280 294 270 z" fill="#fff" w={2.2} /><Shape d={oval(321, 260, 8, 8)} fill="#fff" w={2.2} /><Shape d="M 328 259 l 8 2 l -8 3 z" fill="#ff9640" w={1.6} /><circle cx="323" cy="258" r="1.8" fill={INK} />
      <Rod d="M 344 276 V 250" color="#6bbf59" w={2} /><Shape d={box(341, 238, 7, 16, 3)} fill="#b9753f" w={2} />
    </>
  ) },
};
