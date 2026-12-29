import type { ReactNode } from 'react';
import { CX, GROUND, INK, Shape, oval, type Rig } from './petParts';

/**
 * Quần áo của thú: vẽ đè lên thân, nằm dưới đầu nên cổ áo luôn khớp với cằm.
 * Mọi bộ đều dựng từ hai dáng (áo / váy) đo theo thân, nên bé lớn lên là áo lớn theo.
 */

const SIDES = [-1, 1] as const;
const WHITE = '#ffffff';
const GOLD = '#ffcf5c';

export interface Torso {
  /** Mép trên (khuất sau đầu) và cằm — chỗ bắt đầu nhìn thấy áo. */
  top: number;
  chin: number;
  /** Gấu áo; dưới đó là chân. */
  bottom: number;
  topW: number;
  bottomW: number;
  hemW: number;
}

export const torsoOf = ({ cy, hy, bw }: Rig): Torso => ({
  top: cy + hy * 0.62, chin: cy + hy, bottom: GROUND - 12, topW: bw * 0.7, bottomW: bw * 1.04, hemW: bw * 1.45,
});

/** Trứng không có cổ: áo là một dải ôm quanh vỏ. */
export const EGG_TORSO: Torso = { top: 74, chin: 74, bottom: 99, topW: 34.5, bottomW: 26.5, hemW: 42 };

function shirtPath({ top, bottom, topW, bottomW }: Torso) {
  const m = (top + bottom) / 2;
  return `M ${CX - topW} ${top} C ${CX - Math.max(topW, bottomW) - 1} ${m - 4} ${CX - bottomW - 1.5} ${m + 6} ${CX - bottomW} ${bottom} Q ${CX} ${bottom + 6} ${CX + bottomW} ${bottom} C ${CX + bottomW + 1.5} ${m + 6} ${CX + Math.max(topW, bottomW) + 1} ${m - 4} ${CX + topW} ${top} Q ${CX} ${top + 5} ${CX - topW} ${top} z`;
}

const HEM = GROUND - 4;

function skirtPath({ top, topW, bottomW, chin }: Torso, hemW: number) {
  const waist = chin + 5;
  const w = Math.max(topW, bottomW * 0.8);
  const n = 5;
  const step = (hemW * 2) / n;
  const scallop = Array.from({ length: n }, () => `q ${-step / 2} 7 ${-step} 0`).join(' ');
  return `M ${CX - hemW} ${HEM} Q ${CX - hemW * 0.95} ${waist + 8} ${CX - w} ${waist} L ${CX - topW} ${top} H ${CX + topW} L ${CX + w} ${waist} Q ${CX + hemW * 0.95} ${waist + 8} ${CX + hemW} ${HEM} ${scallop} z`;
}

/** Dải ngang ôm theo thân: thắt lưng, sọc áo. */
function band(t: Torso, y: number, color: string, w: number) {
  const k = (y - t.top) / (t.bottom - t.top);
  const half = t.topW + (t.bottomW - t.topW) * Math.min(1, k * 1.25) - 0.6;
  return <path key={y} d={`M ${CX - half} ${y} Q ${CX} ${y + 5} ${CX + half} ${y}`} stroke={color} strokeWidth={w} fill="none" />;
}

const star = (x: number, y: number, r: number) =>
  `M ${Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const q = i % 2 ? r * 0.48 : r;
    return `${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`;
  }).join(' L ')} z`;

const heart = (x: number, y: number, r: number) =>
  `M ${x} ${y + r} C ${x - r * 1.7} ${y - r * 0.2} ${x - r * 0.8} ${y - r * 1.2} ${x} ${y - r * 0.3} C ${x + r * 0.8} ${y - r * 1.2} ${x + r * 1.7} ${y - r * 0.2} ${x} ${y + r} z`;

function Belt({ t, color, buckle = GOLD }: { t: Torso; color: string; buckle?: string }) {
  const y = t.bottom - 5;
  return (
    <>
      {band(t, y, color, 4.6)}
      <rect x={CX - 4} y={y - 1.2} width="8" height="7" rx="1.6" fill={buckle} stroke={INK} strokeWidth="1.4" />
    </>
  );
}

/** Hai vạt áo mở ra để lộ lớp trong. */
function Lapels({ t, inner, edge }: { t: Torso; inner: string; edge: string }) {
  return (
    <path d={`M ${CX - 9} ${t.top + 3} L ${CX - 5} ${t.bottom + 2.6} H ${CX + 5} L ${CX + 9} ${t.top + 3} z`} fill={inner} stroke={edge} strokeWidth="1.8" strokeLinejoin="round" />
  );
}

function Number({ t, n, color }: { t: Torso; n: string; color: string }) {
  const size = Math.min(18, (t.bottom - t.chin) * 0.72);
  return (
    <text x={CX} y={t.bottom - 1} fontSize={size} fontWeight="900" fontFamily="Arial, sans-serif" textAnchor="middle" fill={color} stroke={INK} strokeWidth="0.8">{n}</text>
  );
}

interface Costume {
  fill: string;
  /** Có giá trị thì là váy; số là độ xoè so với váy đầy đủ. */
  flare?: number;
  detail: (t: Torso) => ReactNode;
}

const COSTUMES: Record<string, Costume> = {
  princessdress: {
    fill: '#ff9fcf', flare: 1,
    detail: (t) => (
      <>
        <path d={`M ${CX - 6} ${t.chin + 6} L ${CX - t.hemW * 0.42} ${HEM + 2} Q ${CX} ${HEM + 5} ${CX + t.hemW * 0.42} ${HEM + 2} L ${CX + 6} ${t.chin + 6} z`} fill="#ffe1f0" />
        {[-0.72, 0.72].map((k) => <path key={k} d={heart(CX + k * t.hemW, HEM - 5, 3)} fill={WHITE} />)}
        <path d={`M ${CX - t.bottomW * 0.8} ${t.chin + 5} Q ${CX} ${t.chin + 9} ${CX + t.bottomW * 0.8} ${t.chin + 5}`} stroke={GOLD} strokeWidth="3.4" fill="none" />
        <Shape d={heart(CX, t.chin + 7, 4)} fill="#ff5c9e" w={1.4} />
      </>
    ),
  },
  jersey: {
    fill: '#e5343d',
    detail: (t) => (
      <>
        {SIDES.map((s) => <path key={s} d={`M ${CX + s * (t.bottomW - 3)} ${t.top + 9} L ${CX + s * (t.bottomW - 4)} ${t.bottom}`} stroke={GOLD} strokeWidth="2.6" />)}
        <Number t={t} n="10" color={WHITE} />
      </>
    ),
  },
  basketjersey: {
    fill: '#ff8a34',
    detail: (t) => (
      <>
        {band(t, t.bottom - 0.5, '#3a5bd0', 3)}
        <Number t={t} n="7" color={WHITE} />
      </>
    ),
  },
  herosuit: {
    fill: '#3f7de0',
    detail: (t) => (
      <>
        <Belt t={t} color="#f2545b" />
        <Shape d={star(CX, (t.chin + t.bottom) / 2 - 1.5, 6.5)} fill={GOLD} w={1.4} />
      </>
    ),
  },
  pirateshirt: {
    fill: WHITE,
    detail: (t) => (
      <>
        {[0.15, 0.42, 0.69].map((k) => band(t, t.chin + (t.bottom - t.chin) * k, '#e5343d', 3.2))}
        {SIDES.map((s) => (
          <Shape key={s} d={`M ${CX + s * t.topW} ${t.top} Q ${CX + s * (t.bottomW + 2)} ${(t.top + t.bottom) / 2} ${CX + s * t.bottomW} ${t.bottom} L ${CX + s * t.bottomW * 0.56} ${t.bottom + 2} L ${CX + s * t.topW * 0.6} ${t.top + 2} z`} fill="#4b3a57" w={1.8} />
        ))}
        <Belt t={t} color="#7a3b2e" />
      </>
    ),
  },
  spacesuit: {
    fill: '#f4f7fb',
    detail: (t) => {
      const y = t.bottom - 12;
      return (
        <>
          {SIDES.map((s) => <path key={s} d={`M ${CX + s * (t.bottomW - 4)} ${t.top + 9} L ${CX + s * (t.bottomW - 5)} ${t.bottom}`} stroke="#ff8a34" strokeWidth="3" />)}
          <rect x={CX - 11} y={y} width="22" height="11" rx="3" fill="#b9cde0" stroke={INK} strokeWidth="1.6" />
          {['#f2545b', GOLD, '#4fc07a'].map((c, i) => <circle key={c} cx={CX - 6 + i * 6} cy={y + 5.5} r="2" fill={c} />)}
        </>
      );
    },
  },
  doctorcoat: {
    fill: WHITE,
    detail: (t) => (
      <>
        <Lapels t={t} inner="#8fd6e8" edge="#8aa3b8" />
        <Shape d={heart(CX + t.bottomW * 0.6, t.bottom - 6, 3.4)} fill="#f2545b" w={1.2} />
      </>
    ),
  },
  chefcoat: {
    fill: WHITE,
    detail: (t) => (
      <>
        {SIDES.map((s) => [4, 11].map((dy) => <circle key={`${s}${dy}`} cx={CX + s * 6} cy={t.bottom - dy + 1} r="1.8" fill="#4b3a57" />))}
        <Shape d={`M ${CX - 9} ${t.chin - 1} Q ${CX} ${t.chin + 5} ${CX + 9} ${t.chin - 1} L ${CX} ${t.chin + 9} z`} fill="#f2545b" w={1.6} />
      </>
    ),
  },
  firejacket: {
    fill: '#e8a13a',
    detail: (t) => (
      <>
        {band(t, t.bottom - 4, '#5b4a3a', 6.4)}
        {band(t, t.bottom - 4, '#e6ff6b', 3)}
        <path d={`M ${CX} ${t.chin} V ${t.bottom + 2}`} stroke={INK} strokeWidth="1.8" />
        {SIDES.map((s) => <path key={s} d={`M ${CX + s * t.bottomW * 0.58} ${t.top + 6} V ${t.bottom - 6}`} stroke="#e6ff6b" strokeWidth="3" />)}
      </>
    ),
  },
  ninjasuit: {
    fill: '#4a4f74',
    detail: (t) => (
      <>
        <path d={`M ${CX - 11} ${t.top + 3} L ${CX + 6} ${t.bottom - 5} M ${CX + 11} ${t.top + 3} L ${CX - 3} ${t.bottom - 10}`} stroke="#c9cdea" strokeWidth="2.6" strokeLinecap="round" />
        {band(t, t.bottom - 4, '#e5343d', 5)}
        <Shape d={`M ${CX + 5} ${t.bottom} l 8 9 l -5 1 l -6 -8 z`} fill="#e5343d" w={1.4} />
      </>
    ),
  },
  rockjacket: {
    fill: '#5a3d8f',
    detail: (t) => {
      const y = (t.chin + t.bottom) / 2;
      return (
        <>
          <Lapels t={t} inner="#ff7ab8" edge={INK} />
          <path d={`M ${CX + 2} ${y - 7} L ${CX - 4} ${y + 2} H ${CX} L ${CX - 2} ${y + 9} L ${CX + 4} ${y - 1} H ${CX} z`} fill="#ffe45c" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
          {SIDES.map((s) => <path key={s} d={star(CX + s * t.bottomW * 0.68, y + 3, 3.4)} fill={GOLD} />)}
        </>
      );
    },
  },
  wizardrobe: {
    fill: '#7a55c7', flare: 0.86,
    detail: (t) => (
      <>
        {([[-0.5, -6, 4], [0.55, -9, 3.4], [0.05, -16, 3], [0.12, -3, 3]] as const).map(([k, dy, r]) => <path key={k} d={star(CX + k * t.hemW, HEM + dy, r)} fill={GOLD} />)}
        <path d={`M ${CX - t.bottomW * 0.8} ${t.chin + 6} Q ${CX} ${t.chin + 10} ${CX + t.bottomW * 0.8} ${t.chin + 6}`} stroke={GOLD} strokeWidth="3" fill="none" />
      </>
    ),
  },
  mermaiddress: {
    fill: '#3cc4b4', flare: 0.86,
    detail: (t) => (
      <>
        {[0, 1, 2].map((r) => {
          const y = HEM - 3 - r * 7;
          const half = t.hemW * (0.66 - r * 0.12);
          const n = 5 - r;
          const w = (half * 2) / n;
          return <path key={r} d={`M ${CX - half} ${y} ${Array.from({ length: n }, () => `q ${w / 2} 6 ${w} 0`).join(' ')}`} stroke="#c9fff2" strokeWidth="1.9" fill="none" strokeLinecap="round" />;
        })}
        {SIDES.map((s) => <Shape key={s} d={oval(CX + s * 6.5, t.chin + 4, 6, 4.6)} fill="#c79bf2" w={1.6} />)}
      </>
    ),
  },
  cowboyvest: {
    fill: '#fff1d6',
    detail: (t) => (
      <>
        <path d={`M ${CX} ${t.chin} V ${t.bottom + 2}`} stroke="#c9b18c" strokeWidth="1.6" />
        {SIDES.map((s) => (
          <Shape key={s} d={`M ${CX + s * t.topW} ${t.top} Q ${CX + s * (t.bottomW + 2)} ${(t.top + t.bottom) / 2} ${CX + s * t.bottomW} ${t.bottom} L ${CX + s * 5} ${t.bottom + 3} L ${CX + s * t.topW * 0.62} ${t.top + 2} z`} fill="#a8623a" w={1.8} />
        ))}
        <Shape d={star(CX + t.bottomW * 0.6, t.bottom - 6, 4.4)} fill={GOLD} w={1.2} />
      </>
    ),
  },
  santasuit: {
    fill: '#e5343d',
    detail: (t) => (
      <>
        <path d={`M ${CX} ${t.chin} V ${t.bottom}`} stroke={WHITE} strokeWidth="5" />
        <path d={`M ${CX - t.bottomW + 1} ${t.bottom + 0.5} Q ${CX} ${t.bottom + 6} ${CX + t.bottomW - 1} ${t.bottom + 0.5}`} stroke={INK} strokeWidth="7.6" strokeLinecap="round" fill="none" />
        <path d={`M ${CX - t.bottomW + 1} ${t.bottom + 0.5} Q ${CX} ${t.bottom + 6} ${CX + t.bottomW - 1} ${t.bottom + 0.5}`} stroke={WHITE} strokeWidth="4.4" strokeLinecap="round" fill="none" />
        <Belt t={{ ...t, bottom: t.bottom - 3 }} color="#3b3350" />
      </>
    ),
  },
  aodaidress: {
    fill: '#e8453c', flare: 0.72,
    detail: (t) => (
      <>
        <path d={`M ${CX - 7} ${t.chin} Q ${CX} ${t.chin + 5} ${CX + 7} ${t.chin}`} stroke={GOLD} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d={`M ${CX + 4} ${t.chin + 3} Q ${CX + t.bottomW * 0.6} ${t.chin + 6} ${CX + t.bottomW * 0.74} ${t.chin + 13}`} stroke={GOLD} strokeWidth="1.6" fill="none" />
        {([[-9, -7], [7, -4], [0, -14]] as const).map(([dx, dy]) => (
          <g key={dx}>
            {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={CX + dx + Math.sin((a * Math.PI) / 180) * 2.6} cy={HEM + dy - Math.cos((a * Math.PI) / 180) * 2.6} r="1.8" fill="#ffd84d" />)}
            <circle cx={CX + dx} cy={HEM + dy} r="1.4" fill="#fff6d0" />
          </g>
        ))}
      </>
    ),
  },
};

export function BodyWear({ id, torso }: { id: string; torso: Torso }) {
  const c = COSTUMES[id];
  if (!c) return null;
  const t = c.flare ? { ...torso, hemW: torso.hemW * c.flare } : torso;
  const d = c.flare ? skirtPath(t, t.hemW) : shirtPath(t);
  return (
    <>
      <Shape d={d} fill={c.fill} w={2.4} />
      {c.detail(t)}
    </>
  );
}

/** Mũ của các bộ hoá trang. `y` là đỉnh đầu. Không có thì trả về null để dùng emoji. */
export function costumeHat(id: string, y: number): ReactNode {
  const dome = (w: number, h: number) => `M ${CX - w} ${y + 9} C ${CX - w} ${y - h} ${CX + w} ${y - h} ${CX + w} ${y + 9} Q ${CX} ${y + 3} ${CX - w} ${y + 9} z`;
  const headband = `M ${CX - 25} ${y + 10} Q ${CX} ${y - 1} ${CX + 25} ${y + 10}`;
  switch (id) {
    case 'tiara':
      return (
        <>
          <Shape d={`M ${CX - 17} ${y + 6} L ${CX - 20} ${y - 8} L ${CX - 9} ${y - 3} L ${CX} ${y - 17} L ${CX + 9} ${y - 3} L ${CX + 20} ${y - 8} L ${CX + 17} ${y + 6} Q ${CX} ${y} ${CX - 17} ${y + 6} z`} fill={GOLD} w={2.2} />
          <Shape d={heart(CX, y - 4, 4)} fill="#ff5c9e" w={1.3} />
          {([[-20, -9], [20, -9], [0, -18]] as const).map(([dx, dy]) => <circle key={dx} cx={CX + dx} cy={y + dy} r="2.6" fill="#ffd3e8" stroke={INK} strokeWidth="1.3" />)}
        </>
      );
    case 'sportband':
      return (
        <>
          <path d={headband} stroke={INK} strokeWidth="10.5" fill="none" strokeLinecap="round" />
          <path d={headband} stroke="#e5343d" strokeWidth="6.4" fill="none" strokeLinecap="round" />
          <path d={headband} stroke={WHITE} strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </>
      );
    case 'ninjaband':
      return (
        <>
          <Shape d={`M ${CX + 24} ${y + 9} l 16 -7 l -1 7 l -13 5 z M ${CX + 24} ${y + 10} l 14 6 l -5 5 l -10 -7 z`} fill="#4a4f74" w={2} />
          <path d={headband} stroke={INK} strokeWidth="11.5" fill="none" strokeLinecap="round" />
          <path d={headband} stroke="#4a4f74" strokeWidth="7.4" fill="none" strokeLinecap="round" />
          <Shape d={`M ${CX - 10} ${y + 0.5} Q ${CX} ${y - 2} ${CX + 10} ${y + 0.5} V ${y + 8} Q ${CX} ${y + 5.5} ${CX - 10} ${y + 8} z`} fill="#dfe6ee" w={1.6} />
          <path d={star(CX, y + 3, 3)} fill="#4a4f74" />
        </>
      );
    case 'piratehat':
      return (
        <>
          <Shape d={`M ${CX - 33} ${y + 5} C ${CX - 26} ${y - 8} ${CX - 16} ${y - 24} ${CX} ${y - 24} C ${CX + 16} ${y - 24} ${CX + 26} ${y - 8} ${CX + 33} ${y + 5} Q ${CX} ${y + 14} ${CX - 33} ${y + 5} z`} fill="#4b3a57" />
          <path d={`M ${CX - 30} ${y + 4} Q ${CX} ${y + 12} ${CX + 30} ${y + 4}`} stroke={GOLD} strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d={`M ${CX - 9} ${y + 1} L ${CX + 9} ${y - 9} M ${CX + 9} ${y + 1} L ${CX - 9} ${y - 9}`} stroke={WHITE} strokeWidth="2.6" strokeLinecap="round" />
          <path d={`${oval(CX, y - 8, 6, 5.4)} M ${CX - 3} ${y - 5} h 6 v 5 h -6 z`} fill={WHITE} />
          {SIDES.map((s) => <circle key={s} cx={CX + s * 2.4} cy={y - 8} r="1.5" fill="#4b3a57" />)}
        </>
      );
    case 'spacehelmet':
      return (
        <>
          {SIDES.map((s) => <Shape key={s} d={oval(CX + s * 27, y + 9, 5, 7)} fill="#ff8a34" w={2.2} />)}
          <Shape d={dome(28, 22)} fill="#f4f7fb" />
          <Shape d={`M ${CX - 19} ${y + 2} Q ${CX} ${y - 10} ${CX + 19} ${y + 2} Q ${CX} ${y - 3} ${CX - 19} ${y + 2} z`} fill="#5fb4f5" w={2} />
          <path d={`M ${CX} ${y - 14} V ${y - 21}`} stroke={INK} strokeWidth="2.4" />
          <circle cx={CX} cy={y - 23} r="3.4" fill="#f2545b" stroke={INK} strokeWidth="1.8" />
        </>
      );
    case 'doctorcap':
      return (
        <>
          <Shape d={dome(25, 17)} fill="#8fdcc8" />
          <path d={`M ${CX - 24} ${y + 5} Q ${CX} ${y - 2} ${CX + 24} ${y + 5}`} stroke="#5fbfa6" strokeWidth="2.6" fill="none" />
          <Shape d={heart(CX, y - 5.5, 4)} fill="#f2545b" w={1.3} />
        </>
      );
    case 'chefhat':
      return (
        <>
          <Shape d={`M ${CX - 16} ${y - 4} C ${CX - 34} ${y - 8} ${CX - 24} ${y - 28} ${CX - 12} ${y - 22} C ${CX - 8} ${y - 34} ${CX + 8} ${y - 34} ${CX + 12} ${y - 22} C ${CX + 24} ${y - 28} ${CX + 34} ${y - 8} ${CX + 16} ${y - 4} z`} fill={WHITE} />
          <Shape d={`M ${CX - 17} ${y - 6} Q ${CX} ${y - 10} ${CX + 17} ${y - 6} V ${y + 6} Q ${CX} ${y + 1} ${CX - 17} ${y + 6} z`} fill={WHITE} />
          <path d={`M ${CX - 6} ${y - 12} v -6 M ${CX + 6} ${y - 12} v -6`} stroke="#b9c4d4" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'firehelmet':
      return (
        <>
          <Shape d={dome(23, 24)} fill="#e5343d" />
          <path d={`M ${CX} ${y - 15} V ${y - 2}`} stroke="#ff8b8b" strokeWidth="3" strokeLinecap="round" />
          <Shape d={`M ${CX - 32} ${y + 8} Q ${CX} ${y - 5} ${CX + 32} ${y + 8} Q ${CX} ${y + 13} ${CX - 32} ${y + 8} z`} fill="#c9242e" />
          <Shape d={`M ${CX - 7} ${y - 9} h 14 v 7 q -1 6 -7 8 q -6 -2 -7 -8 z`} fill={GOLD} w={1.8} />
          <path d={star(CX, y - 3, 3.6)} fill="#e5343d" />
        </>
      );
    case 'headphones':
      return (
        <>
          <path d={`M ${CX - 35} ${y + 24} C ${CX - 38} ${y - 16} ${CX + 38} ${y - 16} ${CX + 35} ${y + 24}`} stroke={INK} strokeWidth="8.4" fill="none" />
          <path d={`M ${CX - 35} ${y + 24} C ${CX - 38} ${y - 16} ${CX + 38} ${y - 16} ${CX + 35} ${y + 24}`} stroke="#ff7ab8" strokeWidth="4.4" fill="none" />
          {SIDES.map((s) => (
            <g key={s}>
              <Shape d={oval(CX + s * 35, y + 27, 7, 10)} fill="#5a3d8f" />
              <path d={star(CX + s * 35, y + 27, 4)} fill={GOLD} />
            </g>
          ))}
        </>
      );
    case 'wizardhat':
      return (
        <>
          <Shape d={`M ${CX - 18} ${y + 3} L ${CX - 3} ${y - 28} Q ${CX + 5} ${y - 38} ${CX + 16} ${y - 28} Q ${CX + 8} ${y - 28} ${CX + 8} ${y - 21} L ${CX + 18} ${y + 3} z`} fill="#7a55c7" />
          <path d={`M ${CX - 16} ${y - 2} Q ${CX} ${y + 2} ${CX + 16} ${y - 2}`} stroke={GOLD} strokeWidth="4" fill="none" />
          <path d={`${star(CX - 2, y - 12, 4.4)} ${star(CX + 5, y - 22, 2.6)}`} fill={GOLD} />
          <Shape d={`M ${CX - 32} ${y + 3} Q ${CX} ${y - 1} ${CX + 32} ${y + 3} Q ${CX} ${y + 15} ${CX - 32} ${y + 3} z`} fill="#68459f" />
        </>
      );
    case 'flowercrown':
      return (
        <>
          <path d={headband} stroke="#4fa866" strokeWidth="4.4" fill="none" strokeLinecap="round" />
          {([[-23, 9, '#ffb347'], [-12, 5, '#ff7ab8'], [0, 3, '#c79bf2'], [12, 5, '#ff7ab8'], [23, 9, '#ffb347']] as const).map(([dx, dy, c]) => (
            <g key={dx}>
              {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={CX + dx + Math.sin((a * Math.PI) / 180) * 4} cy={y + dy - Math.cos((a * Math.PI) / 180) * 4} r="3.1" fill={c} stroke={INK} strokeWidth="1" />)}
              <circle cx={CX + dx} cy={y + dy} r="2.8" fill="#fff3b0" />
            </g>
          ))}
        </>
      );
    case 'santahat':
      return (
        <>
          <Shape d={`M ${CX - 20} ${y + 2} C ${CX - 14} ${y - 26} ${CX + 12} ${y - 32} ${CX + 28} ${y - 8} C ${CX + 20} ${y - 13} ${CX + 16} ${y - 10} ${CX + 20} ${y + 2} z`} fill="#e5343d" />
          <Shape d={`M ${CX - 22} ${y - 1} Q ${CX} ${y - 9} ${CX + 22} ${y - 1} Q ${CX + 27} ${y + 5} ${CX + 21} ${y + 9} Q ${CX} ${y} ${CX - 21} ${y + 9} Q ${CX - 27} ${y + 5} ${CX - 22} ${y - 1} z`} fill={WHITE} />
          <Shape d={oval(CX + 29, y - 5, 5.4, 5.4)} fill={WHITE} w={2.2} />
        </>
      );
    case 'nonla':
      return (
        <>
          <Shape d={`M ${CX - 36} ${y + 7} L ${CX - 2} ${y - 22} Q ${CX} ${y - 24} ${CX + 2} ${y - 22} L ${CX + 36} ${y + 7} Q ${CX} ${y + 14} ${CX - 36} ${y + 7} z`} fill="#f7dfa0" />
          <path d={`M ${CX - 25} ${y + 1} Q ${CX} ${y + 6} ${CX + 25} ${y + 1} M ${CX - 16} ${y - 7} Q ${CX} ${y - 3} ${CX + 16} ${y - 7} M ${CX - 8} ${y - 14} Q ${CX} ${y - 12} ${CX + 8} ${y - 14}`} stroke="#c99a4a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </>
      );
    default:
      return null;
  }
}

/** Đồ cầm tay, đặt cạnh chân phải của thú. */
export function costumeProp(id: string, x: number, y: number): ReactNode {
  if (id !== 'wand') return null;
  return (
    <>
      <path d={`M ${x - 5} ${y} L ${x + 3} ${y - 24}`} stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d={`M ${x - 5} ${y} L ${x + 3} ${y - 24}`} stroke="#ffd3e8" strokeWidth="2.8" strokeLinecap="round" />
      <Shape d={star(x + 5, y - 30, 10)} fill={GOLD} w={2.2} />
    </>
  );
}

export const starPath = star;
