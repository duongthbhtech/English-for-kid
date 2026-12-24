import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { PetArt } from '../../types';

/**
 * Thú cưng vẽ bằng SVG ngay trong code — không emoji, không file ảnh.
 *
 * Vì sao bỏ emoji: emoji do HỆ ĐIỀU HÀNH vẽ, nên 🐶 trên iPhone, Android và Windows
 * ra ba con khác hẳn nhau, và không con nào "baby". Vẽ SVG thì mọi máy giống nhau,
 * phóng to bao nhiêu cũng nét, và chỉnh được đúng mấy thứ làm nên độ cute:
 * đầu to hơn thân, mắt to có đốm sáng, má hồng, chân ngắn.
 *
 * Một bộ phận chung cho mọi loài, phần khác nhau chỉ là màu + tai + đuôi + điểm nhấn
 * (sừng, mỏ, ria…). Nhờ vậy thêm loài mới chỉ là thêm một object, không phải vẽ lại.
 */

export type PetStage = 0 | 1 | 2 | 3;
export type PetMood = 'happy' | 'ok' | 'sad';

/** Đầu càng to so với thân thì càng baby. Trưởng thành thì cao lên, đầu nhỏ lại. */
const PROPORTION: Record<Exclude<PetStage, 0>, { head: number; bodyW: number; bodyH: number; headY: number }> = {
  1: { head: 30, bodyW: 25, bodyH: 20, headY: 42 },
  2: { head: 27, bodyW: 27, bodyH: 25, headY: 38 },
  3: { head: 24, bodyW: 29, bodyH: 31, headY: 34 },
};

function Ears({ art, r, cx, cy }: { art: PetArt; r: number; cx: number; cy: number }) {
  const o = r * 0.78;
  if (art.ears === 'none') return null;
  if (art.ears === 'long') {
    return (
      <>
        {[-1, 1].map((s) => (
          <g key={s}>
            <ellipse cx={cx + s * o * 0.55} cy={cy - r * 1.15} rx={r * 0.2} ry={r * 0.62} fill={art.body} transform={`rotate(${s * 12} ${cx + s * o * 0.55} ${cy - r * 1.15})`} />
            <ellipse cx={cx + s * o * 0.55} cy={cy - r * 1.15} rx={r * 0.1} ry={r * 0.42} fill={art.shade} transform={`rotate(${s * 12} ${cx + s * o * 0.55} ${cy - r * 1.15})`} />
          </g>
        ))}
      </>
    );
  }
  if (art.ears === 'pointed') {
    return (
      <>
        {[-1, 1].map((s) => (
          <g key={s}>
            <path d={`M ${cx + s * o * 0.72} ${cy - r * 0.62} l ${s * r * 0.34} ${-r * 0.62} l ${s * r * 0.1} ${r * 0.72} z`} fill={art.body} />
            <path d={`M ${cx + s * o * 0.78} ${cy - r * 0.62} l ${s * r * 0.22} ${-r * 0.4} l ${s * r * 0.06} ${r * 0.46} z`} fill={art.shade} />
          </g>
        ))}
      </>
    );
  }
  const er = art.ears === 'tiny' ? r * 0.24 : r * 0.36;
  return (
    <>
      {[-1, 1].map((s) => (
        <g key={s}>
          <circle cx={cx + s * o} cy={cy - r * 0.68} r={er} fill={art.body} />
          <circle cx={cx + s * o} cy={cy - r * 0.68} r={er * 0.55} fill={art.shade} />
        </g>
      ))}
    </>
  );
}

function Tail({ art, cx, cy, s }: { art: PetArt; cx: number; cy: number; s: number }) {
  if (art.tail === 'none') return null;
  if (art.tail === 'puff') return <circle cx={cx} cy={cy} r={s * 0.42} fill={art.belly} />;
  if (art.tail === 'long') {
    return <path d={`M ${cx} ${cy} q ${s * 1.1} ${-s * 0.2} ${s * 0.9} ${-s * 1.2}`} stroke={art.body} strokeWidth={s * 0.34} strokeLinecap="round" fill="none" />;
  }
  return <path d={`M ${cx} ${cy} q ${s * 0.9} ${0} ${s * 0.7} ${-s * 0.8} q ${-s * 0.15} ${-s * 0.5} ${-s * 0.6} ${-s * 0.2}`} stroke={art.body} strokeWidth={s * 0.3} strokeLinecap="round" fill="none" />;
}

/** Mắt: to, tròn, hai đốm sáng. Vui thì cong thành ^^, buồn thì sụp mí. */
function Eyes({ mood, cx, cy, r, blink, patched }: { mood: PetMood; cx: number; cy: number; r: number; blink: boolean; patched?: boolean }) {
  const dx = r * 0.42;
  const ey = cy + r * 0.08;
  const er = r * 0.2;

  if (blink) {
    return (
      <>
        {[-1, 1].map((s) => (
          <path
            key={s}
            d={`M ${cx + s * dx - er} ${ey + er * 0.4} q ${er} ${-er * 1.3} ${er * 2} 0`}
            stroke="#2b2b3a"
            strokeWidth={r * 0.09}
            strokeLinecap="round"
            fill="none"
          />
        ))}
      </>
    );
  }

  return (
    <>
      {[-1, 1].map((s) => (
        <g key={s}>
          {/* Gấu trúc có mảng đen quanh mắt: thiếu vòng sáng này thì mắt chìm hẳn vào mảng. */}
          {patched && <ellipse cx={cx + s * dx} cy={ey} rx={er * 1.28} ry={er * 1.28} fill="#fff" opacity="0.92" />}
          <ellipse cx={cx + s * dx} cy={ey} rx={er} ry={mood === 'sad' ? er * 0.78 : er} fill="#2b2b3a" />
          <circle cx={cx + s * dx - er * 0.3} cy={ey - er * 0.35} r={er * 0.34} fill="#fff" />
          <circle cx={cx + s * dx + er * 0.34} cy={ey + er * 0.3} r={er * 0.16} fill="#fff" opacity={0.85} />
          {mood === 'sad' && (
            <path d={`M ${cx + s * dx - er * 1.1} ${ey - er * 0.9} q ${er} ${-er * 0.5} ${er * 2.2} ${er * 0.2}`} stroke="#2b2b3a" strokeWidth={r * 0.07} strokeLinecap="round" fill="none" />
          )}
        </g>
      ))}
    </>
  );
}

export function PetAvatar({
  art,
  stage,
  mood = 'ok',
  size = 160,
  hatching = false,
  className = '',
}: {
  art: PetArt;
  stage: PetStage;
  mood?: PetMood;
  size?: number;
  /** Trứng sắp nở: nứt vỏ và lúc lắc. */
  hatching?: boolean;
  className?: string;
}) {
  // Chớp mắt ngẫu nhiên 3–6 giây một lần cho đỡ như tượng.
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    let timer: number;
    const loop = () => {
      timer = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 140);
        loop();
      }, 3000 + Math.random() * 3000);
    };
    loop();
    return () => window.clearTimeout(timer);
  }, []);

  if (stage === 0) {
    return (
      <motion.svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className={className}
        aria-hidden
        animate={hatching ? { rotate: [-5, 5, -5] } : { rotate: [-1.5, 1.5, -1.5] }}
        transition={{ repeat: Infinity, duration: hatching ? 0.7 : 3 }}
      >
        <ellipse cx="50" cy="92" rx="22" ry="4" fill="#000" opacity="0.1" />
        <ellipse cx="50" cy="56" rx="26" ry="33" fill={art.eggTint ?? '#fdf1dc'} />
        <ellipse cx="42" cy="44" rx="7" ry="10" fill="#fff" opacity="0.6" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={38 + i * 12} cy={70 + (i % 2) * 8} r="3.4" fill={art.body} opacity="0.5" />
        ))}
        {hatching && (
          <path d="M 26 54 l 10 7 l -8 7 l 12 6 l -7 7" stroke="#8a6a3a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        )}
      </motion.svg>
    );
  }

  const p = PROPORTION[stage];
  const headR = p.head;
  const cx = 50;
  const headY = p.headY;
  const bodyY = headY + headR * 0.86;

  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden>
      <ellipse cx={cx} cy="94" rx={p.bodyW * 0.9} ry="4" fill="#000" opacity="0.12" />

      <Tail art={art} cx={cx + p.bodyW * 0.8} cy={bodyY + p.bodyH * 0.5} s={p.bodyW * 0.5} />

      {/* thân + bụng sáng */}
      <ellipse cx={cx} cy={bodyY + p.bodyH * 0.35} rx={p.bodyW} ry={p.bodyH} fill={art.body} />
      <ellipse cx={cx} cy={bodyY + p.bodyH * 0.5} rx={p.bodyW * 0.62} ry={p.bodyH * 0.66} fill={art.belly} />

      {/* chân ngắn mập */}
      {[-1, 1].map((s) => (
        <ellipse key={s} cx={cx + s * p.bodyW * 0.52} cy={bodyY + p.bodyH * 1.2} rx={p.bodyW * 0.3} ry={p.bodyW * 0.2} fill={art.shade} />
      ))}
      {/* tay bé xíu */}
      {[-1, 1].map((s) => (
        <circle key={s} cx={cx + s * (p.bodyW + 2)} cy={bodyY + p.bodyH * 0.45} r={p.bodyW * 0.24} fill={art.body} />
      ))}

      <Ears art={art} r={headR} cx={cx} cy={headY} />

      {/* đầu */}
      <circle cx={cx} cy={headY} r={headR} fill={art.body} />
      {art.ridge &&
        [-1, 0, 1].map((i) => (
          <path
            key={i}
            d={`M ${cx + i * headR * 0.3 - headR * 0.1} ${headY - headR * 0.92} l ${headR * 0.1} ${-headR * 0.26} l ${headR * 0.1} ${headR * 0.26} z`}
            fill={art.shade}
          />
        ))}
      {art.mane && (
        <path
          d={`M ${cx - headR * 0.52} ${headY - headR * 0.78} q ${headR * 0.3} ${-headR * 0.55} ${headR * 0.62} ${-headR * 0.1} q ${headR * 0.34} ${-headR * 0.4} ${headR * 0.52} ${headR * 0.18} q ${-headR * 0.5} ${headR * 0.3} ${-headR * 1.14} ${-headR * 0.08} z`}
          fill={art.mane}
        />
      )}
      {art.horn && (
        <path d={`M ${cx} ${headY - headR * 1.05} l ${-headR * 0.14} ${headR * 0.42} l ${headR * 0.28} 0 z`} fill="#ffd978" stroke="#e8a93a" strokeWidth="0.8" />
      )}
      {art.eyePatch &&
        [-1, 1].map((s) => (
          <ellipse key={s} cx={cx + s * headR * 0.42} cy={headY + headR * 0.08} rx={headR * 0.3} ry={headR * 0.33} fill={art.shade} />
        ))}

      {/* mõm sáng hoặc mỏ */}
      {art.beak ? (
        <path d={`M ${cx - headR * 0.18} ${headY + headR * 0.4} l ${headR * 0.36} 0 l ${-headR * 0.18} ${headR * 0.26} z`} fill="#f7a93b" />
      ) : (
        <ellipse cx={cx} cy={headY + headR * 0.46} rx={headR * 0.34} ry={headR * 0.26} fill={art.belly} />
      )}

      <Eyes mood={mood} cx={cx} cy={headY} r={headR} blink={blink} patched={art.eyePatch} />

      {/* vui thì lấp lánh quanh đầu */}
      {mood === 'happy' &&
        [[-1.05, -0.75], [1.08, -0.5], [-0.95, 0.35]].map(([fx, fy], i) => (
          <motion.path
            key={i}
            d={`M ${cx + fx * headR} ${headY + fy * headR} l 2.2 -2.2 l 2.2 2.2 l -2.2 2.2 z`}
            fill="#fff3a6"
            stroke="#ffd34d"
            strokeWidth="0.5"
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.15, 0.8] }}
            transition={{ repeat: Infinity, duration: 1.6, delay: i * 0.35 }}
          />
        ))}

      {/* má hồng */}
      {[-1, 1].map((s) => (
        <ellipse key={s} cx={cx + s * headR * 0.66} cy={headY + headR * 0.38} rx={headR * 0.17} ry={headR * 0.11} fill="#ff9fb0" opacity="0.75" />
      ))}

      {!art.beak && (
        <path
          d={
            mood === 'sad'
              ? `M ${cx - headR * 0.16} ${headY + headR * 0.62} q ${headR * 0.16} ${-headR * 0.12} ${headR * 0.32} 0`
              : `M ${cx - headR * 0.16} ${headY + headR * 0.56} q ${headR * 0.16} ${headR * 0.16} ${headR * 0.32} 0`
          }
          stroke="#2b2b3a"
          strokeWidth={headR * 0.07}
          strokeLinecap="round"
          fill="none"
        />
      )}

      {art.whiskers &&
        [-1, 1].map((s) =>
          [0, 1].map((i) => (
            <line
              key={`${s}-${i}`}
              x1={cx + s * headR * 0.42}
              y1={headY + headR * 0.42 + i * headR * 0.12}
              x2={cx + s * headR * 0.95}
              y2={headY + headR * 0.34 + i * headR * 0.2}
              stroke="#2b2b3a"
              strokeWidth={headR * 0.04}
              strokeLinecap="round"
              opacity="0.6"
            />
          )),
        )}
    </svg>
  );
}
