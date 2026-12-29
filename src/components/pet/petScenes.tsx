import { motion } from 'framer-motion';
import { CX, INK, Shape, oval, type Rig } from './petParts';

/**
 * Đạo cụ cho từng hành động. Bé nhìn vào phải biết ngay thú đang làm gì mà không cần
 * đọc chữ: tắm có bồn và vòi sen, đi vệ sinh có bồn cầu, ngủ có giường, chơi có bóng.
 *
 * Mỗi cảnh chia hai lớp: Back nằm sau lưng thú, Front che phía trước.
 * Được vẽ tràn nhẹ ra ngoài khung 120×120 (svg để overflow visible).
 */

const loop = (duration: number, delay = 0) => ({ repeat: Infinity, duration, delay });

export function Heart({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <motion.path
      d={`M ${x} ${y} c -3 -5 -10 -2 -6 4 l 6 6 l 6 -6 c 4 -6 -3 -9 -6 -4 z`}
      fill="#ff7aa2"
      stroke={INK}
      strokeWidth="1.6"
      initial={{ opacity: 0 }}
      animate={{ y: [0, -22], opacity: [0, 1, 0], scale: [0.6, 1.1, 0.9] }}
      transition={loop(1.6, delay)}
    />
  );
}

export function Sparkle({ x, y, delay = 0, r = 4 }: { x: number; y: number; delay?: number; r?: number }) {
  const k = r * 0.25;
  return (
    <motion.path
      d={`M ${x} ${y - r} L ${x + k} ${y - k} L ${x + r} ${y} L ${x + k} ${y + k} L ${x} ${y + r} L ${x - k} ${y + k} L ${x - r} ${y} L ${x - k} ${y - k} z`}
      fill="#ffe27a"
      stroke="#e8a93a"
      strokeWidth="0.8"
      strokeLinejoin="round"
      animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.15, 0.7] }}
      transition={loop(1.5, delay)}
    />
  );
}

/* ------------------------------ tắm ------------------------------ */

export function BathBack() {
  return (
    <>
      <path d="M 122 92 V 4 Q 122 -6 112 -6 H 104 Q 98 -6 98 0" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <path d="M 122 92 V 4 Q 122 -6 112 -6 H 104 Q 98 -6 98 0" fill="none" stroke="#c9d6e2" strokeWidth="3" strokeLinecap="round" />
      <Shape d="M 86 7 Q 87 -2 98 -2 Q 109 -2 110 7 z" fill="#dfe9f2" />
    </>
  );
}

export function BathFront({ rig }: { rig: Rig }) {
  const top = rig.cy - rig.hy;
  return (
    <>
      {/* bọt xà phòng đội đầu */}
      <motion.g animate={{ rotate: [-3, 3, -3] }} transition={loop(0.9)}>
        <path d={`${oval(CX - 11, top + 1, 8, 7)} ${oval(CX + 11, top + 1, 8, 7)} ${oval(CX, top - 4, 10, 9)}`} fill="#fff" stroke="#8fc6e8" strokeWidth="4" />
        <path d={`${oval(CX - 11, top + 1, 8, 7)} ${oval(CX + 11, top + 1, 8, 7)} ${oval(CX, top - 4, 10, 9)}`} fill="#fff" />
        <path d={`M ${CX - 4} ${top - 8} q 3 -3 7 -1`} stroke="#bfe3f7" strokeWidth="2" strokeLinecap="round" fill="none" />
      </motion.g>

      {/* nước từ vòi sen */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.path
          key={i}
          d={`M ${88 + i * 4} 12 v 6`}
          stroke="#4fb4e8"
          strokeWidth="2.6"
          strokeLinecap="round"
          initial={{ opacity: 0 }}
          animate={{ y: [0, 58], opacity: [0, 1, 1, 0] }}
          transition={{ ...loop(0.7, i * 0.13), ease: 'easeIn' }}
        />
      ))}

      {/* bồn tắm che nửa người */}
      <Shape d="M 20 110 q -4 9 4 9 q 6 0 6 -8 z M 100 110 q 4 9 -4 9 q -6 0 -6 -8 z" fill="#ffcf5c" />
      <Shape d="M 6 84 H 114 C 113 104 104 115 88 115 H 32 C 16 115 7 104 6 84 z" fill="#ffffff" />
      <path d="M 12 98 C 16 109 24 112.5 33 112.5 H 87 C 96 112.5 104 109 108 98 C 100 106 92 107 86 107 H 34 C 28 107 20 106 12 98 z" fill="#cfe3f0" />
      <Shape d="M 5 79 H 115 a 4 4 0 0 1 0 8 H 5 a 4 4 0 0 1 0 -8 z" fill="#ffffff" />

      {/* bọt trào miệng bồn */}
      {[[16, 78, 6], [26, 76, 8], [37, 79, 6], [84, 79, 6], [95, 76, 8], [105, 79, 5]].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#fff" stroke="#8fc6e8" strokeWidth="1.6" />
      ))}

      {/* vịt cao su */}
      <motion.g animate={{ rotate: [-8, 8, -8], y: [0, -2, 0] }} transition={loop(1.3)}>
        <Shape d="M 8 76 Q 5 66 13 67 Q 12 57 20 58 Q 27 59 25 67 Q 29 76 20 77 Q 12 78 8 76 z" fill="#ffd84d" w={2} />
        <Shape d="M 25 62 l 6 1.5 l -6 2.5 z" fill="#ff9640" w={1.6} />
        <circle cx="21" cy="62.5" r="1.4" fill={INK} />
      </motion.g>

      {/* miếng bọt biển kỳ má */}
      <motion.g animate={{ x: [0, -9, 0], y: [0, 6, 0], rotate: [-10, 10, -10] }} transition={loop(0.7)}>
        <Shape d={`M ${CX + rig.hx - 6} ${rig.cy + 6} h 16 q 3 0 3 3 v 6 q 0 3 -3 3 h -16 q -3 0 -3 -3 v -6 q 0 -3 3 -3 z`} fill="#ffb84d" w={2} />
        <circle cx={CX + rig.hx - 1} cy={rig.cy + 11} r="1.4" fill="#d98a1f" />
        <circle cx={CX + rig.hx + 5} cy={rig.cy + 14} r="1.1" fill="#d98a1f" />
      </motion.g>

      {/* bong bóng */}
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0 }}
          animate={{ y: [0, -62], x: [0, i % 2 ? 5 : -5, 0], opacity: [0, 1, 0] }}
          transition={loop(2 + i * 0.25, i * 0.3)}
        >
          <circle cx={4 + i * 27} cy={74} r={4 + (i % 3) * 1.5} fill="#d8f1ff" fillOpacity="0.75" stroke="#5fb5e0" strokeWidth="1.5" />
          <circle cx={2.5 + i * 27} cy={72.5} r="1.3" fill="#fff" />
        </motion.g>
      ))}
    </>
  );
}

/* ------------------------------ vệ sinh ------------------------------ */

export function ToiletBack() {
  return (
    <>
      {/* két nước sau lưng */}
      <Shape d="M 24 40 H 96 V 82 Q 96 88 90 88 H 30 Q 24 88 24 82 z" fill="#f4f9fd" />
      <path d="M 27 74 H 93 V 82 Q 93 85 90 85 H 30 Q 27 85 27 82 z" fill="#d3e2ee" />
      <Shape d="M 22 34 H 98 a 3 3 0 0 1 3 3 v 2 a 3 3 0 0 1 -3 3 H 22 a 3 3 0 0 1 -3 -3 v -2 a 3 3 0 0 1 3 -3 z" fill="#ffffff" />
      <Shape d="M 90 52 h 11 a 2.5 2.5 0 0 1 0 5 h -11 z" fill="#ffcf5c" w={2} />
      {/* cuộn giấy */}
      <Shape d="M 112 62 h 13 v 30 l -3 -2 l -3 2 l -3 -2 l -4 2 z" fill="#ffffff" w={2} />
      <Shape d={oval(118, 62, 9, 8)} fill="#ffffff" w={2.2} />
      <Shape d={oval(118, 62, 3, 2.7)} fill="#d9b48a" w={1.6} />
    </>
  );
}

/** Thân bồn, vẽ trước thú một lớp nhưng SAU hai bàn chân. */
export function ToiletBowl() {
  return (
    <>
      <Shape d="M 42 104 H 78 L 82 117 H 38 z" fill="#e6f0f7" />
      <Shape d="M 24 88 H 96 C 95 102 84 110 74 110 H 46 C 36 110 25 102 24 88 z" fill="#ffffff" />
      <path d="M 30 97 C 36 106 42 107.5 47 107.5 H 73 C 78 107.5 84 106 90 97 C 82 102 78 102 72 102 H 48 C 42 102 38 102 30 97 z" fill="#d3e2ee" />
      <Shape d="M 24 82 H 96 a 4 4 0 0 1 0 8 H 24 a 4 4 0 0 1 0 -8 z" fill="#bfe3f7" />
    </>
  );
}

export function ToiletFront({ relieved }: { relieved: boolean }) {
  if (relieved) {
    return (
      <>
        <Sparkle x={12} y={26} r={6} />
        <Sparkle x={108} y={18} r={6} delay={0.4} />
        <Sparkle x={8} y={62} r={4} delay={0.7} />
      </>
    );
  }
  // Đang rặn: mồ hôi bắn ra hai bên trán.
  return (
    <>
      {[-1, 1].map((s) => (
        <motion.path
          key={s}
          d={`M ${CX + s * 36} 26 q ${s * 6} 4 ${s * 3} 8 q ${-s * 5} 2 ${-s * 3} -8 z`}
          fill="#8fd3f5"
          stroke={INK}
          strokeWidth="1.5"
          initial={{ opacity: 0 }}
          animate={{ x: [0, s * 8], y: [0, -8], opacity: [0, 1, 0] }}
          transition={loop(0.8, s > 0 ? 0.3 : 0)}
        />
      ))}
    </>
  );
}

/* ------------------------------ ngủ ------------------------------ */

export function BedBack({ rig }: { rig: Rig }) {
  const { cy } = rig;
  return (
    <>
      <Shape d={`M 2 112 V ${cy - 8} Q 2 ${cy - 34} 32 ${cy - 34} H 88 Q 118 ${cy - 34} 118 ${cy - 8} V 112 z`} fill="#d99a5b" />
      <path d={`M 10 112 V ${cy - 6} Q 10 ${cy - 26} 34 ${cy - 26} H 86 Q 110 ${cy - 26} 110 ${cy - 6} V 112 z`} fill="#efb97c" />
      <Shape d={`M 14 ${cy - 6} Q 12 ${cy - 18} 26 ${cy - 16} H 94 Q 108 ${cy - 18} 106 ${cy - 6} V ${cy + 22} Q 108 ${cy + 32} 94 ${cy + 31} H 26 Q 12 ${cy + 32} 14 ${cy + 22} z`} fill="#ffffff" />
    </>
  );
}

export function BedFront({ rig, paw, line }: { rig: Rig; paw: string; line: string }) {
  const y = rig.cy + rig.hy * 0.8;
  const top = rig.cy - rig.hy;
  return (
    <>
      {/* chăn phồng xẹp theo nhịp thở */}
      <motion.g style={{ originY: 1 }} animate={{ scaleY: [1, 1.05, 1] }} transition={loop(2.8)}>
        <Shape d={`M 5 ${y + 6} Q ${CX} ${y - 5} 115 ${y + 6} V 112 H 5 z`} fill="#7fa8f0" />
        {[[22, 20], [46, 30], [72, 19], [97, 28]].map(([x, dy]) => (
          <path key={x} d={oval(x, Math.min(y + dy, 106), 3.4, 3.4)} fill="#ffe27a" />
        ))}
        <Shape d={`M 4 ${y + 4} Q ${CX} ${y - 7} 116 ${y + 4} V ${y + 13} Q ${CX} ${y + 2} 4 ${y + 13} z`} fill="#ffffff" />
        {[-1, 1].map((s) => <Shape key={s} d={oval(CX + s * 17, y + 3, 7, 5.5)} fill={paw} line={line} w={2.2} />)}
      </motion.g>
      <Shape d="M -1 104 H 121 V 116 H -1 z" fill="#d99a5b" />

      {/* mũ ngủ */}
      <Shape d={`M ${CX - 21} ${top + 5} Q ${CX - 8} ${top - 20} ${CX + 24} ${top - 9} Q ${CX + 33} ${top - 4} ${CX + 34} ${top + 6} Q ${CX + 26} ${top - 1} ${CX + 20} ${top + 5} z`} fill="#8b7be8" />
      <Shape d={`M ${CX - 23} ${top + 2} Q ${CX} ${top - 6} ${CX + 23} ${top + 2} a 3.5 3.5 0 0 1 -1 7 Q ${CX} ${top + 2} ${CX - 22} ${top + 9} a 3.5 3.5 0 0 1 -1 -7 z`} fill="#ffffff" w={2.2} />
      <Shape d={oval(CX + 35, top + 9, 5, 5)} fill="#ffe27a" w={2} />

      {/* trăng sao và chữ Z */}
      <Shape d="M -8 -4 A 11 11 0 1 0 5 12 A 10 10 0 0 1 -8 -4 z" fill="#ffe27a" w={2} />
      <Sparkle x={18} y={-4} r={3.5} delay={0.5} />
      {[0, 1, 2].map((i) => (
        <motion.text
          key={i}
          x={100 + i * 8}
          y={34 - i * 11}
          fontSize={13 + i * 5}
          fontWeight="900"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="3"
          paintOrder="stroke"
          initial={{ opacity: 0 }}
          animate={{ y: [6, -6], opacity: [0, 1, 0] }}
          transition={loop(2.4, i * 0.5)}
        >
          Z
        </motion.text>
      ))}
    </>
  );
}

/* ------------------------------ chơi ------------------------------ */

/** Một nhịp tâng bóng; thú nhún cùng nhịp này để trông như đang đội bóng thật. */
export const PLAY_BEAT = 0.85;

export function PlayBack() {
  return (
    <>
      <Shape d="M -12 116 Q -6 103 14 106 Q 60 98 106 106 Q 126 103 132 116 z" fill="#9adf7f" />
      {[[2, 108], [116, 109]].map(([x, y]) => (
        <g key={x}>
          {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={x} cy={y - 3.4} r="2.6" fill="#fff" stroke={INK} strokeWidth="1" transform={`rotate(${a} ${x} ${y})`} />)}
          <circle cx={x} cy={y} r="2.2" fill="#ffcf5c" />
        </g>
      ))}
    </>
  );
}

export function PlayFront({ headTop }: { headTop: number }) {
  const y = headTop - 11;
  return (
    <>
      <motion.g
        animate={{ y: [0, -26, 0] }}
        transition={{ repeat: Infinity, duration: PLAY_BEAT, ease: ['easeOut', 'easeIn'] }}
      >
        <motion.g animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.8, ease: 'linear' }}>
          <Shape d={oval(CX, y, 11, 11)} fill="#ffffff" />
          <path d={`M ${CX} ${y} L ${CX} ${y - 9.7} A 9.7 9.7 0 0 1 ${CX + 8.4} ${y + 4.85} z`} fill="#ff6b6b" />
          <path d={`M ${CX} ${y} L ${CX + 8.4} ${y + 4.85} A 9.7 9.7 0 0 1 ${CX - 8.4} ${y + 4.85} z`} fill="#4fb4e8" />
          <path d={`M ${CX} ${y} L ${CX - 8.4} ${y + 4.85} A 9.7 9.7 0 0 1 ${CX} ${y - 9.7} z`} fill="#ffd84d" />
          <circle cx={CX} cy={y} r="2.6" fill="#fff" stroke={INK} strokeWidth="1.4" />
        </motion.g>
      </motion.g>
      <Heart x={6} y={60} delay={0} />
      <Heart x={114} y={52} delay={0.5} />
      <Heart x={0} y={36} delay={0.9} />
    </>
  );
}

/* ------------------------------ ăn ------------------------------ */

export function EatFront({ rig, food }: { rig: Rig; food: string }) {
  const mouth = rig.cy + rig.hy * 0.55;
  return (
    <>
      <Shape d="M 34 99 Q 60 84 86 99 z" fill="#b9753f" />
      {[[48, 95], [58, 92], [69, 95]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.6" fill="#e0a56a" />)}
      <Shape d="M 28 98 H 92 L 86 115 Q 85 118 81 118 H 39 Q 35 118 34 115 z" fill="#ff8f8f" />
      <path d={`${oval(60, 110, 4, 3.2)} ${oval(54.5, 106, 1.7, 2)} ${oval(60, 104.5, 1.7, 2)} ${oval(65.5, 106, 1.7, 2)}`} fill="#fff" />
      {/* đúng món bé vừa cho, bay từ bát lên miệng */}
      <motion.text
        x={CX}
        y={96}
        textAnchor="middle"
        fontSize="22"
        animate={{ y: [0, mouth - 90, mouth - 90], scale: [1, 1, 0.15], opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 1.3, times: [0, 0.55, 1] }}
      >
        {food}
      </motion.text>
      {[-1, 1].map((s) => (
        <motion.circle
          key={s}
          cx={CX + s * 7}
          cy={mouth + 4}
          r="1.8"
          fill="#b9753f"
          initial={{ opacity: 0 }}
          animate={{ x: [0, s * 9], y: [0, 14], opacity: [1, 0] }}
          transition={loop(0.8, s > 0 ? 0.3 : 0)}
        />
      ))}
    </>
  );
}
