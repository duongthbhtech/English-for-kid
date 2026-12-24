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

/** Thú đang làm gì — quyết định mặt, miệng và hiệu ứng quanh người. */
export type PetDoing = 'eat' | 'bath' | 'sleep' | 'play' | 'toilet' | null;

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
function Eyes({ mood, cx, cy, r, blink, patched, shut }: { mood: PetMood; cx: number; cy: number; r: number; blink: boolean; patched?: boolean; shut?: boolean }) {
  const dx = r * 0.42;
  const ey = cy + r * 0.08;
  const er = r * 0.2;

  if (blink || shut) {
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
  doing = null,
  className = '',
}: {
  art: PetArt;
  stage: PetStage;
  mood?: PetMood;
  size?: number;
  /** Hành động bé vừa bấm — thú diễn lại trong vài giây rồi về bình thường. */
  doing?: PetDoing;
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

  // Ngủ thì phình xẹp chậm như đang thở, chơi thì nhún, ăn thì gật nhẹ.
  const beat =
    doing === 'sleep' ? { scale: [1, 1.05, 1], duration: 3 }
    : doing === 'play' ? { scale: [1, 1.08, 1], duration: 0.5 }
    : doing === 'eat' ? { scale: [1, 1.03, 1], duration: 0.45 }
    : { scale: [1, 1.02, 1], duration: 2.6 };

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      aria-hidden
      data-doing={doing ?? 'idle'}
    >
      <ellipse cx={cx} cy="94" rx={p.bodyW * 0.9} ry="4" fill="#000" opacity="0.12" />
      <motion.g
        style={{ originX: '50px', originY: '94px' }}
        animate={{ scale: beat.scale }}
        transition={{ repeat: Infinity, duration: beat.duration }}
      >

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

      <Eyes mood={mood} cx={cx} cy={headY} r={headR} blink={blink} patched={art.eyePatch} shut={doing === 'sleep' || doing === 'bath'} />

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

      {!art.beak && doing === 'eat' && (
        <motion.ellipse
          cx={cx}
          cy={headY + headR * 0.56}
          rx={headR * 0.17}
          fill="#7a3b46"
          animate={{ ry: [headR * 0.05, headR * 0.17, headR * 0.05] }}
          transition={{ repeat: Infinity, duration: 0.45 }}
        />
      )}
      {!art.beak && doing !== 'eat' && (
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

      {/* ---- hiệu ứng theo hành động ---- */}
      {doing === 'bath' && (
        <>
          {/* bọt xà phòng trên đầu */}
          <circle cx={cx - headR * 0.2} cy={headY - headR * 1.0} r={headR * 0.26} fill="#fff" opacity="0.9" />
          <circle cx={cx + headR * 0.22} cy={headY - headR * 1.06} r={headR * 0.2} fill="#fff" opacity="0.9" />
          <circle cx={cx} cy={headY - headR * 1.2} r={headR * 0.17} fill="#fff" opacity="0.9" />
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.circle
              key={i}
              cx={22 + i * 15}
              r={2.5 + (i % 3)}
              fill="#bfe9ff"
              stroke="#fff"
              strokeWidth="0.8"
              animate={{ cy: [92, 20], opacity: [0, 0.95, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 + i * 0.25, delay: i * 0.2 }}
            />
          ))}
        </>
      )}

      {doing === 'sleep' &&
        [0, 1, 2].map((i) => (
          <motion.text
            key={i}
            x={cx + headR * 0.85 + i * 5}
            fontSize={8 + i * 3}
            fontWeight="bold"
            fill="#6b7a99"
            animate={{ y: [headY - headR * 0.6, headY - headR * 1.6], opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 2.4, delay: i * 0.7 }}
          >
            z
          </motion.text>
        ))}

      {doing === 'play' &&
        [0, 1, 2].map((i) => (
          <motion.path
            key={i}
            d={`M ${22 + i * 28} 70 c -3 -4 -8 -1 -5 3 l 5 6 l 5 -6 c 3 -4 -2 -7 -5 -3 z`}
            fill="#ff7aa2"
            animate={{ y: [0, -34], opacity: [0, 1, 0], scale: [0.7, 1.1, 0.8] }}
            transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.35 }}
          />
        ))}

      {doing === 'toilet' &&
        [0, 1].map((i) => (
          <motion.circle
            key={i}
            cx={cx + (i ? 1 : -1) * headR * 1.25}
            cy={headY - headR * 0.2}
            r={3}
            fill="#cfe6ff"
            stroke="#8fc3ef"
            strokeWidth="0.7"
            animate={{ y: [0, -10], opacity: [0, 0.9, 0] }}
            transition={{ repeat: Infinity, duration: 1.4, delay: i * 0.4 }}
          />
        ))}

      {doing === 'eat' &&
        [0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={cx - headR * 0.5 + i * headR * 0.5}
            cy={headY + headR * 0.95}
            r={1.8}
            fill={art.shade}
            animate={{ y: [0, 8], opacity: [0.9, 0] }}
            transition={{ repeat: Infinity, duration: 1, delay: i * 0.3 }}
          />
        ))}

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
      </motion.g>
    </svg>
  );
}
