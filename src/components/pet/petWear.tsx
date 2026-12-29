import { accessories } from '../../data/rewards';
import { costumeHat, costumeProp, starPath } from './petCostumes';
import { CX, GROUND, INK, Shape, oval, type Rig } from './petParts';

/**
 * Phụ kiện trên người thú. Phần lớn là emoji đặt đúng chỗ; riêng món mà emoji là cả một
 * KHUÔN MẶT (🤠 🥳 🧐 🦸) hoặc phải ôm theo người (kính, cánh) thì vẽ tay, không thì
 * thành ra dán thêm một cái mặt khác lên đầu thú.
 */

const emojiOf = (id: string) => accessories.find((a) => a.id === id)?.emoji ?? '';
const SIDES = [-1, 1] as const;

function Emoji({ id, x, y, size }: { id: string; x: number; y: number; size: number }) {
  return <text x={x} y={y} fontSize={size} textAnchor="middle">{emojiOf(id)}</text>;
}

/** `y` là đỉnh đầu. */
export function Hat({ id, y }: { id: string; y: number }) {
  if (id === 'cowboy') {
    return (
      <>
        <Shape d={`M ${CX - 17} ${y + 3} C ${CX - 15} ${y - 20} ${CX - 8} ${y - 19} ${CX} ${y - 14} C ${CX + 8} ${y - 19} ${CX + 15} ${y - 20} ${CX + 17} ${y + 3} z`} fill="#c98a4b" />
        <path d={`M ${CX - 16} ${y - 3} Q ${CX} ${y + 1} ${CX + 16} ${y - 3} V ${y + 3} H ${CX - 16} z`} fill="#7a3b2e" />
        <Shape d={`M ${CX - 33} ${y - 5} Q ${CX - 20} ${y + 4} ${CX} ${y + 3} Q ${CX + 20} ${y + 4} ${CX + 33} ${y - 5} Q ${CX + 27} ${y + 11} ${CX} ${y + 10} Q ${CX - 27} ${y + 11} ${CX - 33} ${y - 5} z`} fill="#dca161" />
      </>
    );
  }
  if (id === 'party') {
    return (
      <>
        <Shape d={`M ${CX - 14} ${y + 5} L ${CX} ${y - 25} L ${CX + 14} ${y + 5} Q ${CX} ${y + 10} ${CX - 14} ${y + 5} z`} fill="#ff7aa2" />
        <path d={`M ${CX - 10} ${y - 1} L ${CX + 6} ${y - 11} M ${CX - 5} ${y - 12} L ${CX + 2} ${y - 17} M ${CX - 2} ${y + 5} L ${CX + 11} ${y - 2}`} stroke="#ffe27a" strokeWidth="3" strokeLinecap="round" />
        <Shape d={oval(CX, y - 26, 5, 5)} fill="#7fd0f5" w={2} />
      </>
    );
  }
  return costumeHat(id, y) ?? <Emoji id={id} x={CX} y={y + 8} size={32} />;
}

/** `y` là tâm mắt, `dx` là khoảng cách từ trục giữa tới mỗi mắt. */
export function FaceWear({ id, y, dx }: { id: string; y: number; dx: number }) {
  const r = 9;
  if (id === 'monocle') {
    return (
      <>
        <path d={`M ${CX + dx + 7} ${y + 6} q 5 9 1 19`} stroke="#d9a02b" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <circle cx={CX + dx} cy={y} r={r} fill="#d8f1ff" fillOpacity="0.35" stroke={INK} strokeWidth="4.4" />
        <circle cx={CX + dx} cy={y} r={r} fill="none" stroke="#ffcf5c" strokeWidth="2.2" />
      </>
    );
  }
  if (id === 'goggles') {
    return (
      <>
        <path d={`M ${CX - dx - 20} ${y - 3} H ${CX + dx + 20}`} stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d={`M ${CX - dx - 20} ${y - 3} H ${CX + dx + 20}`} stroke="#ff9640" strokeWidth="2.6" strokeLinecap="round" />
        {SIDES.map((s) => (
          <g key={s}>
            <path d={oval(CX + s * dx, y, 11.5, 9)} fill="#8fdcff" fillOpacity="0.55" stroke={INK} strokeWidth="5" />
            <path d={oval(CX + s * dx, y, 11.5, 9)} fill="none" stroke="#ff9640" strokeWidth="2.2" />
          </g>
        ))}
      </>
    );
  }
  if (id === 'heromask') {
    const w = dx + 16;
    return (
      <path
        d={`M ${CX - w} ${y - 9} Q ${CX - dx} ${y - 15} ${CX} ${y - 8} Q ${CX + dx} ${y - 15} ${CX + w} ${y - 9} Q ${CX + w} ${y + 10} ${CX + dx} ${y + 11} Q ${CX + 6} ${y + 10} ${CX} ${y + 3} Q ${CX - 6} ${y + 10} ${CX - dx} ${y + 11} Q ${CX - w} ${y + 10} ${CX - w} ${y - 9} z ${oval(CX - dx, y, 7.6, 7.2)} ${oval(CX + dx, y, 7.6, 7.2)}`}
        fill="#e5343d" fillRule="evenodd" stroke={INK} strokeWidth="2" strokeLinejoin="round"
      />
    );
  }
  if (id === 'eyepatch') {
    return (
      <>
        <path d={`M ${CX - dx - 17} ${y + 1} L ${CX + dx + 14} ${y - 13}`} stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <Shape d={`M ${CX + dx - 10} ${y - 9} Q ${CX + dx} ${y - 14} ${CX + dx + 10} ${y - 9} Q ${CX + dx + 10} ${y + 8} ${CX + dx} ${y + 10} Q ${CX + dx - 10} ${y + 8} ${CX + dx - 10} ${y - 9} z`} fill="#4b3a57" w={2.2} />
      </>
    );
  }
  if (id === 'starglasses') {
    return (
      <>
        <path d={`M ${CX - 6} ${y} H ${CX + 6}`} stroke={INK} strokeWidth="3" />
        {SIDES.map((s) => (
          <g key={s}>
            <path d={starPath(CX + s * dx, y, 14)} fill="#ff7ab8" fillOpacity="0.55" stroke={INK} strokeWidth="5.4" strokeLinejoin="round" />
            <path d={starPath(CX + s * dx, y, 14)} fill="none" stroke="#ffcf5c" strokeWidth="2.6" strokeLinejoin="round" />
          </g>
        ))}
      </>
    );
  }
  const dark = id === 'glasses';
  return (
    <>
      <path d={`M ${CX - dx + r} ${y - 1} Q ${CX} ${y - 5} ${CX + dx - r} ${y - 1} M ${CX - dx - r} ${y - 1} l -7 -3 M ${CX + dx + r} ${y - 1} l 7 -3`} stroke={INK} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      {SIDES.map((s) => (
        <g key={s}>
          <Shape d={oval(CX + s * dx, y, r + 0.5, r)} fill={dark ? '#3b3350' : 'rgba(216,241,255,0.3)'} w={2.8} />
          {dark && <path d={`M ${CX + s * dx - 5} ${y - 1} l 5 -4`} stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.8" />}
        </g>
      ))}
    </>
  );
}

export function NeckWear({ id, y }: { id: string; y: number }) {
  if (id === 'scarf') {
    return (
      <>
        <Shape d={`M ${CX + 6} ${y + 3} l 9 2 l 2 19 l -10 1 z`} fill="#e0444f" w={2.2} />
        <Shape d={`M ${CX - 19} ${y - 1} Q ${CX} ${y + 6} ${CX + 19} ${y - 1} Q ${CX + 23} ${y + 5} ${CX + 18} ${y + 8} Q ${CX} ${y + 14} ${CX - 18} ${y + 8} Q ${CX - 23} ${y + 5} ${CX - 19} ${y - 1} z`} fill="#f2545b" w={2.2} />
        <path d={`M ${CX - 10} ${y + 3.5} l -1 5 M ${CX} ${y + 5} v 5 M ${CX + 8.5} ${y + 19} l 7 -0.8`} stroke="#ffd9dc" strokeWidth="2.4" strokeLinecap="round" />
      </>
    );
  }
  if (id === 'pearls') {
    return (
      <>
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => <circle key={i} cx={CX + i * 5.6} cy={y + 7 - i * i * 0.75} r="3" fill="#fff" stroke={INK} strokeWidth="1.3" />)}
        <Shape d={oval(CX, y + 12, 4, 4.6)} fill="#ff5c9e" w={1.6} />
      </>
    );
  }
  if (id === 'stethoscope') {
    const tube = `M ${CX - 13} ${y - 1} Q ${CX - 10} ${y + 11} ${CX} ${y + 11} Q ${CX + 12} ${y + 11} ${CX + 13} ${y - 1} M ${CX} ${y + 11} v 5`;
    return (
      <>
        <path d={tube} stroke={INK} strokeWidth="4.8" fill="none" strokeLinecap="round" />
        <path d={tube} stroke="#5f8fd8" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <circle cx={CX} cy={y + 18} r="4.6" fill="#dfe6ee" stroke={INK} strokeWidth="1.8" />
        <circle cx={CX} cy={y + 18} r="1.8" fill="#9fb0c4" />
      </>
    );
  }
  if (id === 'bandana') {
    return (
      <>
        <Shape d={`M ${CX - 19} ${y - 2} Q ${CX} ${y + 5} ${CX + 19} ${y - 2} Q ${CX + 10} ${y + 12} ${CX} ${y + 18} Q ${CX - 10} ${y + 12} ${CX - 19} ${y - 2} z`} fill="#e5343d" w={2.2} />
        {([[-9, 5], [0, 6], [9, 5], [0, 12]] as const).map(([dx, dy]) => <circle key={`${dx}${dy}`} cx={CX + dx} cy={y + dy} r="1.5" fill="#fff" />)}
      </>
    );
  }
  return <Emoji id={id} x={CX} y={y + 13} size={id === 'beads' ? 25 : 21} />;
}

/** Vẽ SAU LƯNG thú, xoè ra ngoài thân để không bị che. */
export function BackWear({ id, rig }: { id: string; rig: Rig }) {
  const y = rig.cy + rig.hy;
  if (id === 'wings' || id === 'butterfly') {
    const angel = id === 'wings';
    return (
      <>
        {SIDES.map((s) => (
          <g key={s} transform={`translate(${CX + s * rig.bw * 0.5} ${y + 8}) scale(${s} 1)`}>
            {angel ? (
              <>
                <Shape d="M 0 4 C 12 -18 34 -24 47 -20 C 46 -12 44 -9 41 -7 C 43 -2 38 2 35 2 C 35 8 28 11 24 10 C 18 16 6 14 0 4 z" fill="#ffffff" />
                <path d="M 41 -7 Q 30 -8 22 -3 M 35 2 Q 27 2 20 5" stroke="#a9c3dc" strokeWidth="2" fill="none" strokeLinecap="round" />
              </>
            ) : (
              <>
                <Shape d="M 0 4 C 6 -24 34 -34 46 -20 C 53 -8 34 6 0 4 z" fill="#5fb4f5" />
                <Shape d="M 0 4 C 22 0 40 6 37 18 C 32 30 10 22 0 4 z" fill="#ff9fcf" />
                <circle cx="33" cy="-13" r="4.5" fill="#ffe27a" />
              </>
            )}
          </g>
        ))}
      </>
    );
  }
  if (id === 'cape') {
    const w = rig.bw;
    return <Shape d={`M ${CX - w * 0.6} ${y - 4} C ${CX - w - 20} ${y + 6} ${CX - w - 26} ${GROUND - 14} ${CX - w - 28} ${GROUND + 1} Q ${CX - w} ${GROUND - 5} ${CX} ${GROUND + 1} Q ${CX + w} ${GROUND - 5} ${CX + w + 28} ${GROUND + 1} C ${CX + w + 26} ${GROUND - 14} ${CX + w + 20} ${y + 6} ${CX + w * 0.6} ${y - 4} z`} fill="#f2545b" />;
  }
  if (id === 'jetpack') {
    return (
      <>
        {SIDES.map((s) => {
          const x = CX + s * (rig.bw + 17);
          return (
            <g key={s}>
              <Shape d={`M ${x - 5} ${GROUND - 9} Q ${x} ${GROUND + 12} ${x + 5} ${GROUND - 9} z`} fill="#ffb347" w={2} />
              <Shape d={`M ${x - 8} ${GROUND - 9} V ${y + 9} Q ${x} ${y - 9} ${x + 8} ${y + 9} V ${GROUND - 9} z`} fill="#dfe9f2" />
              <path d={`M ${x - 6.6} ${y + 13} h 13.2`} stroke="#f2545b" strokeWidth="4" />
            </g>
          );
        })}
      </>
    );
  }
  return <Emoji id={id} x={CX - rig.bw - 16} y={GROUND - 8} size={30} />;
}

/** Đồ cầm tay: để cạnh thú, ngay trước cái đuôi. */
export function HandWear({ id, rig }: { id: string; rig: Rig }) {
  const x = CX + rig.bw + 17;
  return costumeProp(id, x, GROUND) ?? <Emoji id={id} x={x} y={GROUND - 1} size={26} />;
}
