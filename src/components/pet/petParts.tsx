import { motion } from 'framer-motion';
import type { PetArt } from '../../types';

/**
 * Các bộ phận của thú, phong cách sticker: viền nâu đậm, đầu bè, mắt to nằm thấp,
 * má hồng có đốm sáng, bóng mềm ở mép dưới và một vòng trắng bao ngoài.
 *
 * Mọi thứ vẽ trên khung 120×120, trục giữa là CX, chân chạm đất ở GROUND.
 */

export const CX = 60;
export const GROUND = 110;
export const INK = '#3a1a1e';
const LINE_W = 2.6;
const SIDES = [-1, 1] as const;

export interface Rig {
  /** Bán kính ngang / dọc của đầu. */
  hx: number;
  hy: number;
  /** Tâm đầu. */
  cy: number;
  /** Nửa bề ngang thân. */
  bw: number;
}

/** Càng bé thì đầu càng to so với thân. */
export const RIGS: Record<1 | 2 | 3, Rig> = {
  1: { hx: 37, hy: 28, cy: 50, bw: 23 },
  2: { hx: 35, hy: 27, cy: 45, bw: 26 },
  3: { hx: 33, hy: 26, cy: 40, bw: 29 },
};

export type BodyPose = 'sit' | 'armsUp' | 'potty';
export type EyeLook = 'open' | 'sleep' | 'joy' | 'strain';
export type MouthLook = 'smile' | 'sad' | 'chew' | 'laugh' | 'tiny';

const lineOf = (art: PetArt) => art.line ?? INK;

/** Ellipse dưới dạng path, để mọi hình đi chung một đường vẽ. */
export const oval = (x: number, y: number, rx: number, ry: number) =>
  `M ${x - rx} ${y} a ${rx} ${ry} 0 1 0 ${rx * 2} 0 a ${rx} ${ry} 0 1 0 ${-rx * 2} 0 z`;

/** Một mảng có viền. `halo` = lượt vẽ vòng trắng của sticker, nằm dưới cùng. */
export function Shape({ d, fill, line = INK, halo = false, w = LINE_W }: { d: string; fill: string; line?: string; halo?: boolean; w?: number }) {
  return (
    <path
      d={d}
      fill={halo ? '#fff' : fill}
      stroke={halo ? '#fff' : line}
      strokeWidth={halo ? 8 : w}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  );
}

/* ------------------------------ thân ------------------------------ */

function Tail({ art, rig, halo }: { art: PetArt; rig: Rig; halo?: boolean }) {
  const x = CX + rig.bw;
  const y = GROUND - 9;
  const line = lineOf(art);
  switch (art.tail) {
    case 'none':
      return null;
    case 'puff':
      return <Shape d={oval(x + 6, y - 2, 7, 7)} fill={art.belly} line={line} halo={halo} />;
    case 'bushy':
      return (
        <>
          <Shape d={`M ${x - 4} ${y + 4} C ${x + 20} ${y + 8} ${x + 28} ${y - 14} ${x + 17} ${y - 32} C ${x + 8} ${y - 26} ${x + 2} ${y - 16} ${x - 4} ${y - 8} z`} fill={art.body} line={line} halo={halo} />
          {!halo && <Shape d={`M ${x + 22} ${y - 17} Q ${x + 21} ${y - 25} ${x + 17} ${y - 32} Q ${x + 10} ${y - 27} ${x + 7} ${y - 21} l 5 -1 l 4 5 z`} fill={art.belly} line={line} w={1.8} />}
        </>
      );
    case 'long':
      return <Shape d={`M ${x - 4} ${y + 5} C ${x + 14} ${y + 8} ${x + 20} ${y - 6} ${x + 15} ${y - 20} C ${x + 13} ${y - 26} ${x + 5} ${y - 24} ${x + 7} ${y - 17} C ${x + 10} ${y - 8} ${x + 6} ${y - 4} ${x - 4} ${y - 5} z`} fill={art.mane ?? art.body} line={line} halo={halo} />;
    default:
      return <Shape d={`M ${x - 2} ${y - 4} C ${x + 2} ${y - 16} ${x + 10} ${y - 23} ${x + 16} ${y - 18} C ${x + 23} ${y - 11} ${x + 13} ${y + 5} ${x - 2} ${y + 3} z`} fill={art.body} line={line} halo={halo} />;
  }
}

function bodyPath({ cy, hy, bw }: Rig) {
  const ny = cy + hy * 0.7;
  return `M ${CX - bw * 0.62} ${ny} C ${CX - bw * 0.95} ${ny + 10} ${CX - bw * 1.08} ${GROUND - 14} ${CX - bw * 0.9} ${GROUND - 2} Q ${CX} ${GROUND + 3} ${CX + bw * 0.9} ${GROUND - 2} C ${CX + bw * 1.08} ${GROUND - 14} ${CX + bw * 0.95} ${ny + 10} ${CX + bw * 0.62} ${ny} z`;
}

export function Body({ art, rig, pose, halo }: { art: PetArt; rig: Rig; pose: BodyPose; halo?: boolean }) {
  const { bw, cy, hy } = rig;
  const line = lineOf(art);
  const limb = art.limb ?? art.body;
  const neck = cy + hy * 0.7;
  const bird = !!art.beak;
  return (
    <>
      <Tail art={art} rig={rig} halo={halo} />
      <Shape d={bodyPath(rig)} fill={art.body} line={line} halo={halo} />
      {!halo && <path d={oval(CX, GROUND - 11, bw * 0.62, 12)} fill={art.belly} />}

      {/* hai đùi bè ra hai bên khi ngồi */}
      {!bird && pose !== 'potty' &&
        SIDES.map((s) => <Shape key={s} d={oval(CX + s * bw * 0.92, GROUND - 8, bw * 0.4, 9.5)} fill={limb} line={line} halo={halo} />)}

      {bird && SIDES.map((s) => <Shape key={s} d={oval(CX + s * bw * 0.42, GROUND + 0.5, 7, 3.6)} fill="#ffb347" line={line} halo={halo} />)}
      {bird && pose !== 'armsUp' &&
        SIDES.map((s) => (
          <Shape key={s} d={`M ${CX + s * bw * 0.76} ${neck + 8} q ${s * 15} 5 ${s * 11} 19 q ${-s * 10} 0 ${-s * 12} -9`} fill={limb} line={line} halo={halo} />
        ))}

      {/* hai chân trước chống xuống, có ngón */}
      {!bird && pose === 'sit' &&
        SIDES.map((s) => {
          const x = CX + s * bw * 0.42;
          return (
            <g key={s}>
              <Shape d={`M ${x - 6} ${GROUND - 18} C ${x - 7} ${GROUND - 8} ${x - 9} ${GROUND + 1.5} ${x} ${GROUND + 1.5} C ${x + 9} ${GROUND + 1.5} ${x + 7} ${GROUND - 8} ${x + 6} ${GROUND - 18}`} fill={limb} line={line} halo={halo} />
              {!halo && <path d={`M ${x - 2.4} ${GROUND + 0.5} v -3.4 M ${x + 2.4} ${GROUND + 0.5} v -3.4`} stroke={line} strokeWidth="1.4" strokeLinecap="round" />}
            </g>
          );
        })}

      {/* ngồi bồn cầu: hai bàn chân đung đưa, tay ôm bụng */}
      {!bird && pose === 'potty' &&
        SIDES.map((s) => (
          <g key={s}>
            <Shape d={oval(CX + s * bw * 0.6, GROUND + 1, 8.5, 9)} fill={limb} line={line} halo={halo} />
            {!halo && <path d={oval(CX + s * bw * 0.6, GROUND + 3, 3.6, 3)} fill="#ffb3c1" />}
            {!halo && ([[line, 11], [limb, 6.4]] as const).map(([color, w]) => (
              <path key={w} d={`M ${CX + s * bw * 0.86} ${neck + 13} Q ${CX + s * bw * 0.95} ${GROUND - 17} ${CX + s * 7} ${GROUND - 17}`} stroke={color} strokeWidth={w} strokeLinecap="round" fill="none" />
            ))}
          </g>
        ))}

      {!halo && art.bow && (
        <g transform={`translate(${CX} ${cy + hy + 3})`}>
          {SIDES.map((s) => (
            <g key={s} transform={`scale(${s} 1)`}>
              <Shape d="M 1 2 L 5 11 L 8 8 L 12 9 L 5 1 z" fill={art.bow!} line={line} w={1.8} />
              <Shape d="M 1 0 C 5 -8 15 -9 15 -2 C 16 6 9 8 1 1 z" fill={art.bow!} line={line} w={2} />
            </g>
          ))}
          <Shape d={oval(0, 0, 3.6, 3.6)} fill={art.bow} line={line} w={2} />
        </g>
      )}
    </>
  );
}

/** Tay giơ cao, vẽ trước mặt đầu. `sides={[1]}` thì chỉ giơ tay phải. */
export function ArmsUp({ art, rig, sides = SIDES }: { art: PetArt; rig: Rig; sides?: readonly number[] }) {
  const limb = art.limb ?? art.body;
  const y = rig.cy + rig.hy;
  return (
    <>
      {sides.map((s) => {
        const d = `M ${CX + s * rig.bw * 0.72} ${y + 7} Q ${CX + s * (rig.hx + 1)} ${y + 3} ${CX + s * (rig.hx + 5)} ${y - 13}`;
        return (
          <g key={s} fill="none" strokeLinecap="round">
            <path d={d} stroke={lineOf(art)} strokeWidth="14" />
            <path d={d} stroke={limb} strokeWidth="9" />
          </g>
        );
      })}
    </>
  );
}

/* ------------------------------ đầu ------------------------------ */

/** Nửa dưới của đầu, đi từ mép phải vòng xuống sang mép trái. */
const jaw = ({ hx, hy, cy }: Rig) =>
  `C ${CX + hx} ${cy + hy * 0.8} ${CX + hx * 0.6} ${cy + hy} ${CX} ${cy + hy} C ${CX - hx * 0.6} ${cy + hy} ${CX - hx} ${cy + hy * 0.8} ${CX - hx} ${cy + 2}`;

const headPath = (rig: Rig) => {
  const { hx, hy, cy } = rig;
  return `M ${CX - hx} ${cy + 2} C ${CX - hx} ${cy - hy * 0.72} ${CX - hx * 0.55} ${cy - hy} ${CX} ${cy - hy} C ${CX + hx * 0.55} ${cy - hy} ${CX + hx} ${cy - hy * 0.72} ${CX + hx} ${cy + 2} ${jaw(rig)} z`;
};

/** Tai mọc sau đầu: nhọn, dài, tròn. */
function BackEars({ art, rig, halo }: { art: PetArt; rig: Rig; halo?: boolean }) {
  const { hx, hy, cy } = rig;
  const line = lineOf(art);
  const fill = art.limb ?? art.body;
  const inner = art.earInner ?? '#ffc2cc';
  return (
    <>
      {SIDES.map((s) => {
        if (art.ears === 'long') {
          return (
            <g key={s} transform={`rotate(${s * 14} ${CX + s * hx * 0.4} ${cy - hy * 0.7})`}>
              <Shape d={oval(CX + s * hx * 0.4, cy - hy * 1.25, 7.5, 18)} fill={fill} line={line} halo={halo} />
              {!halo && <path d={oval(CX + s * hx * 0.4, cy - hy * 1.25, 3.4, 12)} fill={inner} />}
            </g>
          );
        }
        if (art.ears === 'pointed') {
          const ear = (k: number) =>
            `M ${CX + s * hx * (0.62 - 0.36 * k)} ${cy - hy * 0.72} Q ${CX + s * hx * (0.68 + 0.02 * k)} ${cy - hy * (0.85 + 0.62 * k)} ${CX + s * hx * (0.72 + 0.1 * k)} ${cy - hy * (0.85 + 0.56 * k)} Q ${CX + s * hx * (0.72 + 0.26 * k)} ${cy - hy * (0.7 + 0.1 * k)} ${CX + s * hx * (0.66 + 0.29 * k)} ${cy - hy * 0.3} z`;
          return (
            <g key={s}>
              <Shape d={ear(1)} fill={fill} line={line} halo={halo} />
              {!halo && <path d={ear(0.55)} fill={inner} />}
            </g>
          );
        }
        if (art.ears === 'round') {
          return (
            <g key={s}>
              <Shape d={oval(CX + s * hx * 0.72, cy - hy * 0.78, 10, 10)} fill={fill} line={line} halo={halo} />
              {!halo && !art.limb && <path d={oval(CX + s * hx * 0.72, cy - hy * 0.78, 5, 5)} fill={inner} />}
            </g>
          );
        }
        return null;
      })}
    </>
  );
}

/** Tai cún cụp xuống hai bên, vẽ đè lên đầu. */
function FloppyEars({ art, rig, halo }: { art: PetArt; rig: Rig; halo?: boolean }) {
  const { hx, hy, cy } = rig;
  const t = cy - hy;
  return (
    <>
      {SIDES.map((s) => {
        const x = (k: number) => CX + s * hx * k;
        return (
          <g key={s}>
            <Shape
              d={`M ${x(0.5)} ${t + hy * 0.12} C ${x(0.85)} ${t - 3} ${x(1.02)} ${t + hy * 0.32} ${x(1.14)} ${t + hy * 0.52} C ${x(1.42)} ${t + hy * 0.85} ${x(1.36)} ${t + hy * 1.42} ${x(1.08)} ${t + hy * 1.44} C ${x(0.78)} ${t + hy * 1.42} ${x(0.8)} ${t + hy * 0.8} ${x(0.62)} ${t + hy * 0.42}`}
              fill={art.limb ?? art.body}
              line={lineOf(art)}
              halo={halo}
            />
            {!halo && (
              <path
                d={`M ${x(1.29)} ${t + hy * 0.98} C ${x(1.3)} ${t + hy * 1.42} ${x(0.9)} ${t + hy * 1.52} ${x(0.87)} ${t + hy * 1.05} C ${x(0.98)} ${t + hy * 1.3} ${x(1.18)} ${t + hy * 1.24} ${x(1.29)} ${t + hy * 0.98} z`}
                fill={art.shade}
                opacity="0.55"
              />
            )}
          </g>
        );
      })}
    </>
  );
}

/** Tâm hai mắt — kính cũng dựa vào đây để nằm đúng chỗ. */
export function eyeSpot(art: PetArt, rig: Rig, capped = false) {
  const high = art.bumps && !capped;
  return {
    dx: rig.hx * (high ? 0.5 : 0.46),
    y: high ? rig.cy - rig.hy * 0.78 : rig.cy + rig.hy * 0.14,
  };
}

function Eyes({ art, rig, look, sad, capped }: { art: PetArt; rig: Rig; look: EyeLook; sad: boolean; capped: boolean }) {
  const ink = lineOf(art);
  const er = rig.hx * 0.145;
  const { dx, y } = eyeSpot(art, rig, capped);
  return (
    <>
      {SIDES.map((s) => {
        const x = CX + s * dx;
        const arc = { stroke: art.eyePatch ? '#fff' : ink, strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
        if (look === 'sleep') return <path key={s} d={`M ${x - er} ${y} q ${er} ${er * 1.2} ${er * 2} 0`} {...arc} />;
        if (look === 'joy') return <path key={s} d={`M ${x - er} ${y + er * 0.4} q ${er} ${-er * 1.7} ${er * 2} 0`} {...arc} />;
        if (look === 'strain') return <path key={s} d={`M ${x + s * er} ${y - er * 0.8} L ${x - s * er * 0.7} ${y} L ${x + s * er} ${y + er * 0.8}`} {...arc} />;
        return (
          <g key={s}>
            {art.eyePatch && <circle cx={x} cy={y} r={er * 1.22} fill="#fff" />}
            <ellipse cx={x} cy={y} rx={er} ry={er * 1.05} fill={ink} />
            <circle cx={x + er * 0.28} cy={y - er * 0.38} r={er * 0.36} fill="#fff" />
            <circle cx={x + er * 0.36} cy={y + er * 0.36} r={er * 0.2} fill="#fff" />
            {!art.bumps && !art.eyePatch && (
              <path
                d={sad
                  ? `M ${x + s * er * 0.9} ${y - er * 1.45} L ${x - s * er * 0.5} ${y - er * 2.05}`
                  : `M ${x + s * er * 0.6} ${y - er * 1.75} L ${x - s * er * 0.3} ${y - er * 1.95}`}
                stroke={ink}
                strokeWidth="2.3"
                strokeLinecap="round"
              />
            )}
          </g>
        );
      })}
    </>
  );
}

function Mouth({ art, rig, look }: { art: PetArt; rig: Rig; look: MouthLook }) {
  const ink = lineOf(art);
  const y = rig.cy + rig.hy * 0.36;
  const stroke = { stroke: ink, strokeWidth: 2.1, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

  if (art.beak) {
    const open = look === 'laugh' || look === 'chew';
    return (
      <>
        {open && (
          <motion.path
            d={`M ${CX - 4.5} ${y + 1} Q ${CX} ${y + 11} ${CX + 4.5} ${y + 1} z`}
            fill="#e8743b"
            {...stroke}
            style={{ originY: 0 }}
            animate={look === 'chew' ? { scaleY: [0.3, 1, 0.3] } : { scaleY: 1 }}
            transition={{ repeat: look === 'chew' ? Infinity : 0, duration: 0.4 }}
          />
        )}
        <path d={`M ${CX - 6} ${y} Q ${CX} ${y - 6} ${CX + 6} ${y} Q ${CX} ${y + (open ? 3 : 7)} ${CX - 6} ${y} z`} fill="#ffb347" {...stroke} />
      </>
    );
  }

  const m = y + 3;
  return (
    <>
      {!art.noNose && (
        <>
          <ellipse cx={CX} cy={y - 1.4} rx="4" ry="2.8" fill={ink} />
          <ellipse cx={CX - 1} cy={y - 2.3} rx="1.4" ry="0.7" fill="#fff" opacity="0.6" />
        </>
      )}
      {look === 'smile' && <path d={`M ${CX - 7} ${m - 0.5} q 1 4.2 4 3.8 q 3 -0.4 3 -3.4 q 0 3 3 3.4 q 3 0.4 4 -3.8`} fill="none" {...stroke} />}
      {look === 'sad' && <path d={`M ${CX - 4.5} ${m + 4.5} q 4.5 -4.5 9 0`} fill="none" {...stroke} />}
      {look === 'tiny' && <ellipse cx={CX} cy={m + 2.6} rx="2.2" ry="2" fill="#a8434f" {...stroke} strokeWidth={1.6} />}
      {look === 'laugh' && (
        <>
          <path d={`M ${CX - 6.5} ${m} Q ${CX} ${m + 2} ${CX + 6.5} ${m} Q ${CX + 5.5} ${m + 10} ${CX} ${m + 10} Q ${CX - 5.5} ${m + 10} ${CX - 6.5} ${m} z`} fill="#a8434f" {...stroke} />
          <ellipse cx={CX} cy={m + 7} rx="3" ry="1.9" fill="#ff9fb0" />
        </>
      )}
      {look === 'chew' && (
        <motion.ellipse
          cx={CX}
          cy={m + 3.5}
          rx={4.6}
          ry={4}
          fill="#a8434f"
          {...stroke}
          animate={{ scaleY: [0.25, 1, 0.25], scaleX: [1.15, 0.9, 1.15] }}
          transition={{ repeat: Infinity, duration: 0.4 }}
        />
      )}
    </>
  );
}

export function Head({ art, rig, eyes, mouth, halo, sad = false, flushed = false, capped = false }: {
  art: PetArt; rig: Rig; eyes: EyeLook; mouth: MouthLook; halo?: boolean; sad?: boolean; flushed?: boolean;
  /** Đầu đang bị bọt hoặc mũ che: mắt lồi của ếch phải tụt xuống mặt mới thấy được. */
  capped?: boolean;
}) {
  const { hx, hy, cy } = rig;
  const line = lineOf(art);
  const d = headPath(rig);
  const top = cy - hy;
  const bumps = art.bumps
    ? SIDES.map((s) => <Shape key={s} d={oval(CX + s * hx * 0.5, cy - hy * 0.78, hx * 0.29, hx * 0.29)} fill={art.body} line={line} halo={halo} />)
    : null;
  const ridge = art.ridge
    ? [-1, 0, 1].map((i) => (
        <Shape key={i} d={`M ${CX + i * 12 - 6} ${top + 5 + Math.abs(i) * 1.5} Q ${CX + i * 13} ${top - 25 + Math.abs(i) * 6} ${CX + i * 12 + 6} ${top + 5 + Math.abs(i) * 1.5} z`} fill={art.shade} line={line} halo={halo} />
      ))
    : null;
  const horn = art.horn ? (
    <Shape d={`M ${CX - 5} ${top + 4} L ${CX} ${top - 17} L ${CX + 5} ${top + 4} z`} fill="#ffd978" line={line} halo={halo} />
  ) : null;

  if (halo) {
    return (
      <>
        <BackEars art={art} rig={rig} halo />
        {bumps}{ridge}{horn}
        <Shape d={d} fill="#fff" halo />
        {art.ears === 'floppy' && <FloppyEars art={art} rig={rig} halo />}
      </>
    );
  }

  const blushY = cy + hy * 0.44;
  return (
    <>
      <BackEars art={art} rig={rig} />
      {ridge}
      {bumps}

      {/* nền đầu: lớp bóng ở dưới, lớp sáng co nhỏ và đẩy lên nên chừa ra viền bóng mềm */}
      <path d={d} fill={art.body} />
      <path d={d} fill={art.shade} opacity="0.5" />
      <path d={d} fill={art.body} transform={`translate(${CX} ${top}) scale(0.95 0.91) translate(${-CX} ${-top})`} />

      {art.mask === 'cheeks' && (
        <path d={`M ${CX + hx} ${cy + 2} ${jaw(rig)} Q ${CX - hx * 0.4} ${cy - 1} ${CX} ${cy + hy * 0.28} Q ${CX + hx * 0.4} ${cy - 1} ${CX + hx} ${cy + 2} z`} fill={art.belly} />
      )}
      {art.mask === 'face' && (
        <g fill={art.belly}>
          {SIDES.map((s) => <path key={s} d={oval(CX + s * hx * 0.4, cy + hy * 0.08, hx * 0.46, hy * 0.6)} />)}
          <path d={oval(CX, cy + hy * 0.36, hx * 0.72, hy * 0.5)} />
        </g>
      )}
      {art.stripes && (
        <path d={`M ${CX} ${top + 3} v 8 M ${CX - 7} ${top + 4} v 5 M ${CX + 7} ${top + 4} v 5`} stroke={art.shade} strokeWidth="3.4" strokeLinecap="round" />
      )}
      {art.eyePatch && SIDES.map((s) => (
        <ellipse key={s} cx={CX + s * hx * 0.48} cy={cy + hy * 0.16} rx={hx * 0.24} ry={hy * 0.36} fill={art.shade} transform={`rotate(${s * 24} ${CX + s * hx * 0.48} ${cy + hy * 0.16})`} />
      ))}

      <Shape d={d} fill="none" line={line} />
      {/* che đoạn viền cắt ngang chân hai mắt lồi của ếch */}
      {art.bumps && SIDES.map((s) => <path key={s} d={oval(CX + s * hx * 0.5, cy - hy * 0.7, hx * 0.24, hx * 0.24)} fill={art.body} />)}
      {art.ears === 'floppy' && <FloppyEars art={art} rig={rig} />}
      {art.tuft && <Shape d={`M ${CX - 3} ${top + 1} Q ${CX - 9} ${top - 8} ${CX - 3} ${top - 8} Q ${CX} ${top - 13} ${CX + 3} ${top - 8} Q ${CX + 9} ${top - 8} ${CX + 3} ${top + 1}`} fill={art.body} line={line} w={2} />}
      {horn}
      {art.horn && <path d={`M ${CX - 3.4} ${top - 3} l 5.4 -2 M ${CX - 1.4} ${top - 8.5} l 2.4 -1`} stroke="#e8a93a" strokeWidth="1.3" strokeLinecap="round" />}
      {art.mane && (
        <Shape d={`M ${CX - 3} ${top + 1} C ${CX - 16} ${top - 5} ${CX - hx * 0.85} ${top + 6} ${CX - hx * 0.9} ${cy - 3} C ${CX - hx * 0.62} ${cy - 5} ${CX - hx * 0.5} ${cy - 9} ${CX - hx * 0.42} ${cy - 13} C ${CX - 8} ${cy - 12} ${CX - 2} ${top + 10} ${CX - 3} ${top + 1} z`} fill={art.mane} line={line} w={2.2} />
      )}

      {/* má hồng có đốm sáng */}
      {SIDES.map((s) => {
        const x = CX + s * hx * 0.67;
        return (
          <g key={s}>
            <ellipse cx={x} cy={blushY} rx={hx * 0.17} ry={hy * 0.13} fill={flushed ? '#ff6f86' : '#ffa3b1'} opacity="0.85" />
            <circle cx={x - 2.4} cy={blushY - 0.8} r="0.9" fill="#fff" opacity="0.85" />
            <circle cx={x + 0.6} cy={blushY + 0.6} r="0.9" fill="#fff" opacity="0.85" />
          </g>
        );
      })}
      {art.whiskers && SIDES.map((s) => (
        <path key={s} d={`M ${CX + s * hx * 0.86} ${cy + hy * 0.3} l ${s * 9} -2 M ${CX + s * hx * 0.84} ${cy + hy * 0.5} l ${s * 9} 2`} stroke={line} strokeWidth="1.7" strokeLinecap="round" />
      ))}

      <Mouth art={art} rig={rig} look={mouth} />
      <Eyes art={art} rig={rig} look={eyes} sad={sad} capped={capped} />
    </>
  );
}
