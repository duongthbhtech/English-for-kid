import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import type { PetArt } from '../../types';
import { ArmsUp, CX, GROUND, INK, Shape, eyeSpot, oval, type EyeLook, type MouthLook, type Rig } from './petParts';
import { Heart, PlayBack, Sparkle } from './petScenes';

/**
 * Đồ vật bé mua cho từng phòng. Mỗi món có:
 *   - `Prop`  : hình món đồ, dùng cho cả kệ đồ, cửa hàng lẫn lúc thú chơi — bé thấy đúng
 *               một món đó ở mọi nơi;
 *   - `box`   : khung nhìn khi hiện một mình trên kệ;
 *   - `Scene` : cảnh thú chơi với món đó.
 *
 * Khung vẽ 120×120 như mọi cảnh khác, được tràn nhẹ ra ngoài.
 */

const loop = (duration: number, delay = 0) => ({ repeat: Infinity, duration, delay });

/** Thanh tròn có viền: khung xích đu, chân bạt nhún, cán chổi… */
export function Rod({ d, color, w = 4 }: { d: string; color: string; w?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth={w + 4.4} />
      <path d={d} stroke={color} strokeWidth={w} />
    </g>
  );
}

function Bubble({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill="#d8f1ff" fillOpacity="0.7" stroke="#5fb5e0" strokeWidth="1.6" />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.22} fill="#fff" />
    </>
  );
}

function Note({ x, y, delay, color }: { x: number; y: number; delay: number; color: string }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ y: [0, -26], x: [0, 5, -3], opacity: [0, 1, 0] }} transition={loop(1.5, delay)}>
      <Rod d={`M ${x + 5} ${y} V ${y - 14} L ${x + 12} ${y - 11}`} color={color} w={1.4} />
      <Shape d={oval(x, y, 5, 4)} fill={color} w={2} />
    </motion.g>
  );
}

/* ------------------------------ hình từng món ------------------------------ */

const DrumProp = () => (
  <>
    <Shape d="M 35 89 V 108 Q 60 121 85 108 V 89 z" fill="#ff6b6b" />
    <path d="M 37 95 L 47 111 L 60 99 L 73 111 L 83 95" stroke="#ffe27a" strokeWidth="3" fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <Shape d={oval(60, 89, 25, 7.5)} fill="#fff8e6" />
  </>
);

const KiteProp = () => (
  <>
    <path d="M 0 22 Q 8 30 1 38 Q -6 46 2 54" stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    {[[4, 31, '#ffd84d'], [-2, 43, '#7ddc8c']].map(([x, y, c]) => (
      <Shape key={y} d={`M ${x} ${y} l -6 -4 v 8 z M ${x} ${y} l 6 -4 v 8 z`} fill={String(c)} w={1.6} />
    ))}
    <Shape d="M 0 -22 L 17 -3 L 0 22 L -17 -3 z" fill="#ff7aa2" />
    <path d="M 0 -20 L 15 -3 L 0 -3 z M 0 20 L -15 -3 L 0 -3 z" fill="#7fd0f5" />
    <path d="M 0 -21 V 21 M -16 -3 H 16" stroke={INK} strokeWidth="1.8" />
  </>
);

const TrampolineProp = () => (
  <>
    <Rod d="M 20 103 L 14 117" color="#9fb3c8" />
    <Rod d="M 100 103 L 106 117" color="#9fb3c8" />
    <Rod d="M 46 107 L 44 119" color="#9fb3c8" />
    <Rod d="M 74 107 L 76 119" color="#9fb3c8" />
    <Shape d={oval(60, 101, 51, 10)} fill="#4fb4e8" />
    <Shape d={oval(60, 100, 40, 6.2)} fill="#57507a" w={2} />
  </>
);

const SwingFrame = () => (
  <>
    <Rod d="M 6 -12 L -8 114" color="#ff8f5a" w={5} />
    <Rod d="M 114 -12 L 128 114" color="#ff8f5a" w={5} />
    <Rod d="M 2 -12 H 118" color="#ffcf5c" w={6} />
  </>
);
const SwingSeat = () => (
  <>
    {[31, 89].map((x) => <path key={x} d={`M ${x} -10 V 99`} stroke={INK} strokeWidth="3" />)}
    <Shape d="M 25 97 H 95 a 3.5 3.5 0 0 1 0 7 H 25 a 3.5 3.5 0 0 1 0 -7 z" fill="#4fb4e8" />
  </>
);
const SwingProp = () => <><SwingFrame /><SwingSeat /></>;

function Wheel({ x, spin }: { x: number; spin?: boolean }) {
  return (
    <motion.g animate={spin ? { rotate: 360 } : undefined} transition={{ repeat: Infinity, duration: 0.5, ease: 'linear' }}>
      <Shape d={oval(x, 113, 5, 5)} fill="#ffd84d" w={2.4} />
      <path d={`M ${x - 2.4} 113 h 4.8`} stroke={INK} strokeWidth="1.5" />
    </motion.g>
  );
}
const SkateboardProp = ({ spin }: { spin?: boolean }) => (
  <>
    <Wheel x={38} spin={spin} />
    <Wheel x={82} spin={spin} />
    <Shape d="M 15 98 Q 20 104 32 104 H 88 Q 100 104 105 98 Q 109 109 90 109 H 30 Q 11 109 15 98 z" fill="#8b7be8" />
    <path d="M 34 106.4 H 86" stroke="#ffe27a" strokeWidth="1.8" strokeLinecap="round" />
  </>
);

const SlideProp = () => (
  <>
    <Rod d="M 0 114 V 24" color="#ffcf5c" />
    <Rod d="M 22 114 V 24" color="#ffcf5c" />
    {[52, 67, 82, 97].map((y) => <Rod key={y} d={`M 1 ${y} H 21`} color="#ffcf5c" w={2.6} />)}
    <Shape d="M 6 33 C 50 33 56 95 124 103 V 113 C 46 110 42 48 6 46 z" fill="#ff6b6b" />
    <path d="M 10 37 C 48 38 54 98 121 106" stroke="#ffb3b3" strokeWidth="2.6" fill="none" strokeLinecap="round" />
  </>
);

/** Đầu lông ở gốc toạ độ, cán kéo sang phải. */
const ToothbrushProp = () => (
  <>
    <Shape d="M -7 -8 H 7 V 1 H -7 z" fill="#ffffff" w={2} />
    <path d="M -2.5 -7 V 0 M 2.5 -7 V 0" stroke="#9fd8f5" strokeWidth="1.6" />
    <Shape d="M -9 0 H 40 a 3.2 3.2 0 0 1 0 6.4 H -9 a 3.2 3.2 0 0 1 0 -6.4 z" fill="#4fc48a" w={2.2} />
  </>
);

/** Tay cầm ở gốc toạ độ, vòng thổi phía trên. */
const BubblesProp = () => (
  <>
    <Rod d="M 0 6 V -14" color="#ff7aa2" w={3.4} />
    <circle cx="0" cy="-23" r="9" fill="#d8f1ff" fillOpacity="0.6" stroke={INK} strokeWidth="6" />
    <circle cx="0" cy="-23" r="9" fill="none" stroke="#ff7aa2" strokeWidth="2.6" />
  </>
);

/** Tay cầm ở gốc toạ độ, miệng gió quay sang trái. */
const HairdryerProp = () => (
  <>
    <Shape d="M -4 -24 H 7 L 4 4 Q 3 8 -1 8 Q -5 8 -5 4 z" fill="#8b7be8" />
    <Shape d="M -20 -37 L 2 -42 Q 16 -42 16 -30 Q 16 -18 2 -18 L -20 -23 z" fill="#b3a6f7" />
    <Shape d="M -25 -39 H -19 V -21 H -25 z" fill="#57507a" w={2} />
    <Shape d={oval(5, -30, 5, 5)} fill="#ffe27a" w={2} />
  </>
);

const SoapProp = () => (
  <>
    <Shape d="M -13 -8 H 13 Q 18 -8 18 -2 V 3 Q 18 9 13 9 H -13 Q -18 9 -18 3 V -2 Q -18 -8 -13 -8 z" fill="#ff9fc0" />
    <path d={oval(0, 0, 11, 4.4)} fill="none" stroke="#ffd3e2" strokeWidth="2.2" />
    <Bubble x={-13} y={-9} r={5} /><Bubble x={-4} y={-12} r={6} /><Bubble x={14} y={-9} r={4} />
  </>
);

function Flower({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={x} cy={y - 5} r="4" fill={color} stroke={INK} strokeWidth="1.6" transform={`rotate(${a} ${x} ${y})`} />)}
      <circle cx={x} cy={y} r="3.6" fill="#ffd84d" stroke={INK} strokeWidth="1.4" />
    </g>
  );
}
const FlowersProp = ({ live }: { live?: boolean }) => (
  <>
    <motion.g style={{ originY: 1 }} animate={live ? { rotate: [-5, 5, -5] } : undefined} transition={loop(1.8)}>
      <path d="M 60 102 Q 52 96 43 90 M 60 102 V 86 M 60 102 Q 68 96 77 90" stroke={INK} strokeWidth="5" fill="none" />
      <path d="M 60 102 Q 52 96 43 90 M 60 102 V 86 M 60 102 Q 68 96 77 90" stroke="#5fc46b" strokeWidth="2.4" fill="none" />
      <Flower x={42} y={90} color="#ff9fc0" />
      <Flower x={78} y={90} color="#b3a6f7" />
      <Flower x={60} y={86} color="#ff8080" />
    </motion.g>
    <Shape d="M 46 103 H 74 L 70 118 H 50 z" fill="#e8925a" />
    <Shape d="M 43 100 H 77 V 106 H 43 z" fill="#f5ab74" />
  </>
);

const BookProp = ({ live }: { live?: boolean }) => (
  <>
    <Shape d="M 60 92 Q 44 85 26 89 V 113 Q 44 109 60 116 Q 76 109 94 113 V 89 Q 76 85 60 92 z" fill="#4fb4e8" />
    <Shape d="M 60 90 Q 46 83 30 86 V 108 Q 46 105 60 112 z" fill="#fffdf4" w={2} />
    <Shape d="M 60 90 Q 74 83 90 86 V 108 Q 74 105 60 112 z" fill="#fffdf4" w={2} />
    <path d="M 36 92 Q 46 90 54 94 M 36 98 Q 46 96 54 100" stroke="#b9c6d6" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M 75 95 c -3 -5 -9 -1 -5 3 l 5 5 l 5 -5 c 4 -4 -2 -8 -5 -3 z" fill="#ff7aa2" />
    {live && (
      <motion.g style={{ originX: 0 }} animate={{ scaleX: [1, -1] }} transition={{ repeat: Infinity, duration: 0.7, repeatDelay: 0.9 }}>
        <Shape d="M 60 90 Q 74 83 90 86 V 108 Q 74 105 60 112 z" fill="#fff6d8" w={2} />
      </motion.g>
    )}
  </>
);

const TeddyProp = () => (
  <>
    {[-1, 1].map((s) => (
      <g key={s}>
        <Shape d={oval(60 + s * 9, 82, 4.6, 4.6)} fill="#c98a4b" w={2.2} />
        <Shape d={oval(60 + s * 10, 115, 5.5, 4.5)} fill="#c98a4b" w={2.2} />
      </g>
    ))}
    <Shape d={oval(60, 107, 12.5, 11)} fill="#c98a4b" />
    <path d={oval(60, 108, 7, 6.5)} fill="#f3d3a4" />
    <Shape d={oval(60, 90, 13, 11)} fill="#c98a4b" />
    <path d={oval(60, 94, 5.5, 4)} fill="#f3d3a4" />
    <circle cx="55" cy="89" r="1.6" fill={INK} /><circle cx="65" cy="89" r="1.6" fill={INK} />
    <path d={oval(60, 92.5, 2, 1.4)} fill={INK} />
    <Shape d="M 60 101 l -7 -4 v 8 z M 60 101 l 7 -4 v 8 z" fill="#ff6b6b" w={1.6} />
  </>
);

/** Thị kính ở gốc toạ độ, ống ngắm chĩa sang phải. */
const TelescopeTube = () => (
  <>
    <Shape d="M 4 -5 H 26 V 5 H 4 z" fill="#ffcf5c" />
    <Shape d="M 24 -8 H 54 V 8 H 24 z" fill="#5f8df0" />
    <Shape d="M 52 -10 H 59 V 10 H 52 z" fill="#ffcf5c" />
    <Shape d="M -2 -6.5 H 5 V 6.5 H -2 z" fill="#57507a" />
  </>
);
const TelescopeProp = () => (
  <>
    <Rod d="M 28 2 L 14 40" color="#b9753f" w={3} />
    <Rod d="M 28 2 L 42 40" color="#b9753f" w={3} />
    <Rod d="M 28 2 V 42" color="#b9753f" w={3} />
    <g transform="translate(2 14) rotate(-28)"><TelescopeTube /></g>
  </>
);

const Toast = () => (
  <>
    <Shape d="M -8 9 V -3 Q -13 -10 -5 -11 H 5 Q 13 -10 8 -3 V 9 z" fill="#d9954f" w={2.2} />
    <path d="M -5 6 V -3 Q -8 -7 -3 -8 H 3 Q 8 -7 5 -3 V 6 z" fill="#ffe3b0" />
  </>
);
const ToasterBody = () => (
  <>
    <Shape d="M 34 118 V 101 Q 34 92 43 92 H 77 Q 86 92 86 101 V 118 z" fill="#7fd0f5" />
    <path d="M 44 97 H 76" stroke="#d8f1ff" strokeWidth="3" strokeLinecap="round" />
    <Shape d="M 86 100 h 6 v 5 h -6 z" fill="#57507a" w={2} />
    <circle cx="52" cy="108" r="2" fill={INK} /><circle cx="68" cy="108" r="2" fill={INK} />
    <path d="M 56 110.5 q 4 4 8 0" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
  </>
);
const ToasterProp = () => (
  <>
    <g transform="translate(49 88)"><Toast /></g>
    <g transform="translate(71 88)"><Toast /></g>
    <ToasterBody />
  </>
);

const PotProp = () => (
  <>
    <Rod d="M 34 97 H 27 V 103 H 34" color="#57507a" w={2.4} />
    <Rod d="M 86 97 H 93 V 103 H 86" color="#57507a" w={2.4} />
    <Shape d="M 33 90 H 87 V 108 Q 87 118 77 118 H 43 Q 33 118 33 108 z" fill="#ff8f5a" />
    <path d="M 39 98 V 108" stroke="#ffc6a3" strokeWidth="3.4" strokeLinecap="round" />
    <Shape d={oval(60, 90, 28, 6.5)} fill="#ffc94d" />
    {[[46, 90, '#ff6b6b'], [58, 92, '#6bbf59'], [71, 89, '#ff6b6b'], [64, 87, '#ff9640']].map(([x, y, c]) => (
      <circle key={x} cx={x} cy={y} r="2.8" fill={String(c)} />
    ))}
  </>
);

const BlenderProp = ({ live }: { live?: boolean }) => (
  <>
    <Shape d="M 45 82 H 75 L 71 105 H 49 z" fill="#eaf7ff" />
    <path d="M 47.2 88 H 72.8 L 70 103.6 H 50 z" fill="#ff8fb0" />
    {[[53, 93, '#ff5f6d'], [62, 97, '#ffd84d'], [67, 92, '#8b7be8']].map(([x, y, c], i) => (
      <motion.circle key={x} cx={x} cy={y} r="3.2" fill={String(c)} stroke={INK} strokeWidth="1.2"
        animate={live ? { cx: [52, 68, 52], cy: [92, 99, 92] } : undefined} transition={loop(0.5, i * 0.16)} />
    ))}
    <Shape d="M 43 78 H 77 V 83 H 43 z" fill="#57507a" />
    <Shape d="M 47 104 H 73 L 78 118 H 42 z" fill="#4fc48a" />
    <circle cx="60" cy="111.5" r="3" fill="#ffe27a" stroke={INK} strokeWidth="1.6" />
  </>
);

/* ------------------------------ cảnh chơi ------------------------------ */

interface SceneProps {
  /** Cả con thú đã mặc đồ, tay để trống cho cảnh tự vẽ. */
  pet: ReactNode;
  art: PetArt;
  rig: Rig;
}

/** Đặt thú với tỉ lệ `k`, chân chạm vào điểm (x, y). */
function At({ x = CX, y = GROUND, k = 1, children }: { x?: number; y?: number; k?: number; children: ReactNode }) {
  return <g transform={`translate(${x} ${y}) scale(${k}) translate(${-CX} ${-GROUND})`}>{children}</g>;
}

function Paw({ art, x, y }: { art: PetArt; x: number; y: number }) {
  return <Shape d={oval(x, y, 7, 5.6)} fill={art.limb ?? art.body} line={art.line} w={2.2} />;
}

/** Thú thở nhẹ khi ngồi với món đồ trước mặt. */
function Sway({ children, deg = 2, s = 1.6 }: { children: ReactNode; deg?: number; s?: number }) {
  return <motion.g style={{ originY: 1 }} animate={{ rotate: [-deg, deg, -deg] }} transition={loop(s)}>{children}</motion.g>;
}

const Shadow = ({ rig }: { rig: Rig }) => <ellipse cx={CX} cy={GROUND + 3} rx={rig.bw * 1.5} ry="4.5" fill="#000" opacity="0.13" />;

/** Bàn tay phải giơ lên (xem ArmsUp). */
const handOf = (rig: Rig) => ({ x: CX + rig.hx + 5, y: rig.cy + rig.hy - 13 });
const mouthOf = (rig: Rig) => rig.cy + rig.hy * 0.36 + 6;

const DrumScene = ({ pet, art }: SceneProps) => (
  <>
    <PlayBack />
    <motion.g style={{ originY: 1 }} animate={{ scaleY: [1, 0.96, 1] }} transition={loop(0.4)}>{pet}</motion.g>
    <DrumProp />
    {[-1, 1].map((s) => (
      <motion.g key={s} animate={{ y: [0, -9, 0] }} transition={loop(0.4, s > 0 ? 0.2 : 0)}>
        <Rod d={`M ${CX + s * 31} 82 L ${CX + s * 11} 87`} color="#e0a56a" w={2.4} />
        <Shape d={oval(CX + s * 10, 87, 3.4, 3.4)} fill="#fff" w={2} />
        <Paw art={art} x={CX + s * 32} y={82} />
      </motion.g>
    ))}
    <Note x={4} y={50} delay={0} color="#8b7be8" />
    <Note x={112} y={44} delay={0.5} color="#ff7aa2" />
    <Note x={-4} y={24} delay={0.9} color="#4fb4e8" />
  </>
);

const KITE_K = 0.74;
const KiteScene = ({ pet, art, rig }: SceneProps) => {
  const h = handOf(rig);
  const x = 40 + (h.x - CX) * KITE_K;
  const y = GROUND + (h.y - GROUND) * KITE_K;
  return (
    <>
      {[[8, 4], [84, -14]].map(([cx, cy], i) => (
        <motion.path key={cx} d={`${oval(cx, cy, 9, 7)} ${oval(cx + 11, cy - 3, 9, 8)} ${oval(cx + 21, cy, 8, 6)}`} fill="#fff" opacity="0.9" animate={{ x: [0, 8, 0] }} transition={loop(5, i)} />
      ))}
      <PlayBack />
      {/* cả dây lẫn diều đung đưa quanh bàn tay */}
      <motion.g style={{ originX: 0, originY: 1 }} animate={{ rotate: [-6, 7, -6] }} transition={loop(2.2)}>
        <path d={`M ${x} ${y} Q ${x + 24} ${y - 16} 114 10`} stroke={INK} strokeWidth="1.6" fill="none" />
        <g transform="translate(114 6) rotate(18)"><KiteProp /></g>
      </motion.g>
      <Sway deg={1.5}>
        <At x={40} k={KITE_K}>{pet}<ArmsUp art={art} rig={rig} /></At>
      </Sway>
    </>
  );
};

const JUMP = 0.8;
const TrampolineScene = ({ pet, art, rig }: SceneProps) => (
  <>
    <PlayBack />
    <TrampolineProp />
    <motion.g animate={{ y: [0, -34, 0] }} transition={{ repeat: Infinity, duration: JUMP, ease: ['easeOut', 'easeIn'] }}>
      <motion.g style={{ originY: 1 }} animate={{ scaleY: [0.84, 1.04, 1.04, 0.84], scaleX: [1.1, 0.98, 0.98, 1.1] }} transition={{ repeat: Infinity, duration: JUMP, times: [0, 0.2, 0.85, 1] }}>
        <At y={101} k={0.66}>{pet}<ArmsUp art={art} rig={rig} /></At>
      </motion.g>
    </motion.g>
    <Sparkle x={4} y={40} r={5} />
    <Sparkle x={116} y={28} r={6} delay={0.4} />
  </>
);

const SwingScene = ({ pet, art, rig }: SceneProps) => (
  <>
    <PlayBack />
    <motion.g style={{ originY: 0 }} animate={{ rotate: [-14, 14, -14] }} transition={{ ...loop(2.2), ease: 'easeInOut' }}>
      {/* khung vô hình để tâm quay luôn ở giữa xà ngang, dù đuôi thú lệch một bên */}
      <rect x="0" y="-12" width="120" height="118" fill="none" />
      <SwingSeat />
      <At y={99} k={0.68}>{pet}<ArmsUp art={art} rig={rig} /></At>
    </motion.g>
    <SwingFrame />
  </>
);

const SkateboardScene = ({ pet, art, rig }: SceneProps) => (
  <>
    <PlayBack />
    {[70, 84, 97].map((y, i) => (
      <motion.path key={y} d={`M ${i % 2 ? -14 : -8} ${y} h 16 M ${i % 2 ? 114 : 120} ${y} h 12`} stroke="#fff" strokeWidth="3" strokeLinecap="round" animate={{ opacity: [0, 1, 0], x: [6, -6] }} transition={loop(0.5, i * 0.15)} />
    ))}
    <motion.g animate={{ x: [-18, 18, -18] }} transition={{ ...loop(2.2), ease: 'easeInOut' }}>
      <Sway deg={5} s={1.1}>
        <SkateboardProp spin />
        <At y={105} k={0.76}>{pet}<ArmsUp art={art} rig={rig} /></At>
      </Sway>
    </motion.g>
  </>
);

/** Trèo thang rồi trượt theo đúng đường cong của máng. */
const RIDE = {
  x: [11, 11, 31, 51, 77, 106, 106],
  y: [112, 36, 47, 68, 92, 104, 104],
  // nghiêng ít hơn độ dốc: thú ngả lưng ra sau như trượt thật
  rotate: [0, 0, 10, 18, 12, 2, 0],
};
const SlideScene = ({ pet, art, rig }: SceneProps) => (
  <>
    <PlayBack />
    <SlideProp />
    <motion.g
      style={{ originY: 1 }}
      initial={{ x: RIDE.x[0], y: RIDE.y[0], opacity: 0 }}
      animate={{ ...RIDE, opacity: [0, 1, 1, 0] }}
      transition={{
        repeat: Infinity, duration: 2.8, times: [0, 0.4, 0.5, 0.58, 0.67, 0.78, 1], ease: 'linear',
        opacity: { repeat: Infinity, duration: 2.8, times: [0, 0.05, 0.93, 1] },
      }}
    >
      <At x={0} y={0} k={0.46}>{pet}<ArmsUp art={art} rig={rig} /></At>
    </motion.g>
  </>
);

/** Ngồi, tay phải cầm đồ giơ lên, tay trái để trên bụng. */
function Holding({ pet, art, rig, children }: SceneProps & { children: ReactNode }) {
  return (
    <>
      <Shadow rig={rig} />
      {pet}
      <Paw art={art} x={CX - rig.bw * 0.45} y={GROUND - 14} />
      {children}
      <ArmsUp art={art} rig={rig} sides={[1]} />
    </>
  );
}

const ToothbrushScene = (p: SceneProps) => {
  const y = mouthOf(p.rig);
  return (
    <>
      <Holding {...p}>
        {[[-9, 1, 4], [-4, 6, 4.6], [4, 6, 4.4], [9, 1, 3.6]].map(([x, dy, r], i) => (
          <motion.circle key={x} cx={CX + x} cy={y + dy} r={r} fill="#fff" stroke="#8fc6e8" strokeWidth="1.4" animate={{ scale: [0.8, 1.2, 0.8] }} transition={loop(0.7, i * 0.12)} />
        ))}
        <motion.g animate={{ x: [-5, 5, -5] }} transition={loop(0.35)}>
          <g transform={`translate(${CX} ${y - 1})`}><ToothbrushProp /></g>
        </motion.g>
      </Holding>
      <Sparkle x={10} y={30} r={6} />
      <Sparkle x={112} y={20} r={5} delay={0.5} />
    </>
  );
};

const BubblesScene = (p: SceneProps) => {
  const h = handOf(p.rig);
  return (
    <>
      <Holding {...p}>
        <g transform={`translate(${h.x} ${h.y - 4})`}><BubblesProp /></g>
      </Holding>
      {[[-96, 9, 0], [-30, 13, 0.5], [12, 10, 1], [-62, 8, 1.4], [4, 7, 1.8]].map(([dx, r, delay]) => (
        <motion.g key={dx} initial={{ opacity: 0 }} animate={{ x: [0, dx * 0.6, dx], y: [0, -30, -52], scale: [0.2, 1, 1.15], opacity: [0, 1, 1, 0] }} transition={{ ...loop(2.4, delay), opacity: { ...loop(2.4, delay), times: [0, 0.15, 0.9, 1] } }}>
          <Bubble x={h.x} y={h.y - 27} r={r} />
        </motion.g>
      ))}
    </>
  );
};

const HairdryerScene = (p: SceneProps) => {
  const h = handOf(p.rig);
  return (
    <>
      <Sway deg={2.5} s={0.8}>
        <Holding {...p}>
          <g transform={`translate(${h.x + 1} ${h.y - 2})`}><HairdryerProp /></g>
        </Holding>
      </Sway>
      {[-37, -30, -23].map((dy, i) => (
        <motion.path key={dy} d={`M ${h.x - 30} ${h.y + dy} q -6 -5 -12 0 t -12 0 t -12 0`} stroke="#ff9f5a" strokeWidth="3" fill="none" strokeLinecap="round" initial={{ opacity: 0 }} animate={{ x: [6, -34], opacity: [0, 0.95, 0] }} transition={loop(0.8, i * 0.2)} />
      ))}
      <Sparkle x={4} y={70} r={5} delay={0.3} />
    </>
  );
};

const SoapScene = ({ pet, art }: SceneProps) => (
  <>
    {pet}
    <Rod d="M 101 94 V 84 Q 101 78 94 78 H 86 Q 81 78 81 83" color="#c9d6e2" w={4} />
    {[0, 1, 2].map((i) => (
      <motion.path key={i} d={`M ${79 + i * 2} 86 v 5`} stroke="#4fb4e8" strokeWidth="2.4" strokeLinecap="round" initial={{ opacity: 0 }} animate={{ y: [0, 9], opacity: [0, 1, 0] }} transition={loop(0.4, i * 0.12)} />
    ))}
    <motion.g animate={{ x: [-5, 5, -5], rotate: [-6, 6, -6] }} transition={loop(0.5)}><g transform="translate(58 90) scale(0.85)"><SoapProp /></g></motion.g>
    <motion.g animate={{ x: [4, -3, 4] }} transition={loop(0.5)}><Paw art={art} x={41} y={92} /></motion.g>
    <motion.g animate={{ x: [-4, 3, -4] }} transition={loop(0.5)}><Paw art={art} x={74} y={92} /></motion.g>
    <Shape d="M 18 95 H 108 Q 105 114 84 118 H 42 Q 21 114 18 95 z" fill="#ffffff" />
    <path d="M 26 105 Q 32 113 44 115 H 82 Q 94 113 100 105 Q 84 111 63 111 Q 42 111 26 105 z" fill="#cfe3f0" />
    <Shape d="M 15 92 H 111 a 3.5 3.5 0 0 1 0 7 H 15 a 3.5 3.5 0 0 1 0 -7 z" fill="#d8f1ff" />
    {[0, 1, 2, 3].map((i) => (
      <motion.g key={i} initial={{ opacity: 0 }} animate={{ y: [0, -56], x: [0, i % 2 ? 7 : -7], opacity: [0, 1, 0] }} transition={loop(1.9, i * 0.4)}>
        <Bubble x={[14, 34, 92, 110][i]} y={86} r={4 + (i % 3) * 1.6} />
      </motion.g>
    ))}
  </>
);

const FlowersScene = ({ pet, art, rig }: SceneProps) => (
  <>
    <Shadow rig={rig} />
    <motion.g style={{ originY: 1 }} animate={{ scaleY: [1, 0.96, 1] }} transition={loop(1.8)}>{pet}</motion.g>
    <FlowersProp live />
    <Paw art={art} x={43} y={111} /><Paw art={art} x={77} y={111} />
    {[[8, 78, '#ff9fc0'], [110, 72, '#b3a6f7'], [2, 52, '#ff8080'], [116, 46, '#ff9fc0']].map(([x, y, c], i) => (
      <motion.path key={x} d={oval(Number(x), Number(y), 4.5, 3)} fill={String(c)} stroke={INK} strokeWidth="1.3" initial={{ opacity: 0 }} animate={{ y: [0, -30], x: [0, i % 2 ? 6 : -6, 0], rotate: [0, 180], opacity: [0, 1, 0] }} transition={loop(2.2, i * 0.45)} />
    ))}
    <Heart x={110} y={30} delay={0.6} />
  </>
);

const BookScene = ({ pet, art, rig }: SceneProps) => (
  <>
    <Shadow rig={rig} />
    <Sway deg={1.5} s={2.4}>{pet}</Sway>
    <BookProp live />
    <Paw art={art} x={28} y={103} /><Paw art={art} x={92} y={103} />
    {/* chữ và sao bay ra từ trang sách */}
    {[['A', 8, '#ff6b6b'], ['B', 110, '#4fb4e8'], ['C', -4, '#4fc48a']].map(([t, x, c], i) => (
      <motion.text key={t} x={Number(x)} y={74} fontSize="18" fontWeight="900" textAnchor="middle" fill={String(c)} stroke="#fff" strokeWidth="4" paintOrder="stroke" initial={{ opacity: 0 }} animate={{ y: [8, -40], opacity: [0, 1, 0] }} transition={loop(2.4, i * 0.7)}>{t}</motion.text>
    ))}
    <Sparkle x={114} y={24} r={6} delay={0.3} />
    <Sparkle x={8} y={22} r={5} delay={0.8} />
  </>
);

const TeddyScene = ({ pet, art, rig }: SceneProps) => (
  <>
    <Shadow rig={rig} />
    <Sway deg={4} s={1.8}>
      {pet}
      <TeddyProp />
      <Paw art={art} x={47} y={105} /><Paw art={art} x={73} y={105} />
    </Sway>
    <Heart x={6} y={58} delay={0} />
    <Heart x={114} y={50} delay={0.5} />
    <Heart x={0} y={32} delay={1} />
  </>
);

const TelescopeScene = ({ pet, art, rig }: SceneProps) => {
  const eye = eyeSpot(art, rig);
  const x = CX + eye.dx + 1;
  return (
    <>
      {[[-14, 30, 4], [14, 2, 5], [44, -14, 4], [84, -10, 6], [134, 40, 4], [-8, 66, 3.5]].map(([sx, sy, r], i) => <Sparkle key={sx} x={sx} y={sy} r={r} delay={i * 0.25} />)}
      <motion.g animate={{ y: [0, -4, 0] }} transition={loop(2.4)}>
        <Shape d={oval(134, -4, 9, 9)} fill="#ffb07a" />
        <path d="M 120 1 Q 134 8 148 -9" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M 120 1 Q 134 8 148 -9" stroke="#ffe27a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </motion.g>
      {pet}
      <Paw art={art} x={CX - rig.bw * 0.45} y={GROUND - 14} />
      <Rod d={`M ${x + 33} ${eye.y - 20} L ${x + 24} 116`} color="#b9753f" w={3} />
      <Rod d={`M ${x + 33} ${eye.y - 20} L ${x + 46} 116`} color="#b9753f" w={3} />
      <motion.g style={{ originX: 0, originY: 1 }} animate={{ rotate: [-3, 3, -3] }} transition={loop(3)}>
        <g transform={`translate(${x} ${eye.y}) rotate(-32)`}><TelescopeTube /></g>
      </motion.g>
      <ArmsUp art={art} rig={rig} sides={[1]} />
    </>
  );
};

const ToasterScene = ({ pet, art }: SceneProps) => (
  <>
    {pet}
    {/* bánh bật ra hai bên cho khỏi che mặt thú */}
    {[-1, 1].map((s) => (
      <motion.g key={s} animate={{ x: [0, 0, s * 30, s * 34], y: [0, 3, -56, 0], rotate: [0, 0, s * 90, s * 170], opacity: [1, 1, 1, 0] }} transition={{ repeat: Infinity, duration: 1.7, times: [0, 0.35, 0.62, 1], ease: ['linear', 'easeOut', 'easeIn'] }}>
        <g transform={`translate(${CX + s * 11} 88)`}><Toast /></g>
      </motion.g>
    ))}
    <motion.g style={{ originY: 1 }} animate={{ scaleY: [1, 0.94, 1.05, 1] }} transition={{ repeat: Infinity, duration: 1.7, times: [0, 0.35, 0.42, 1] }}><ToasterBody /></motion.g>
    <Paw art={art} x={33} y={108} /><Paw art={art} x={93} y={104} />
  </>
);

/** Mũ đầu bếp, đội thay mũ bé đang mặc. */
const ChefHat = ({ y }: { y: number }) => (
  <>
    <Shape d={`M ${CX - 15} ${y + 4} L ${CX - 17} ${y - 9} C ${CX - 31} ${y - 14} ${CX - 23} ${y - 29} ${CX - 11} ${y - 24} C ${CX - 7} ${y - 34} ${CX + 7} ${y - 34} ${CX + 11} ${y - 24} C ${CX + 23} ${y - 29} ${CX + 31} ${y - 14} ${CX + 17} ${y - 9} L ${CX + 15} ${y + 4} Q ${CX} ${y} ${CX - 15} ${y + 4} z`} fill="#ffffff" />
    <path d={`M ${CX - 14} ${y - 3} Q ${CX} ${y - 7} ${CX + 14} ${y - 3}`} stroke="#cfe3f0" strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </>
);

const PotScene = ({ pet, art, rig }: SceneProps) => (
  <>
    {pet}
    <ChefHat y={rig.cy - rig.hy + 2} />
    <PotProp />
    <motion.g animate={{ x: [-9, 7, -9], y: [0, 2, 0] }} transition={loop(1.1)}>
      <Rod d="M 60 90 L 82 80" color="#e0a56a" w={3} />
      <Paw art={art} x={84} y={79} />
    </motion.g>
    <Paw art={art} x={29} y={100} />
    {[14, 104, 22].map((x, i) => (
      <motion.path key={x} d={`M ${x} 82 q -6 -7 0 -14 t 0 -14`} stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" initial={{ opacity: 0 }} animate={{ y: [4, -26], opacity: [0, 0.9, 0] }} transition={loop(1.8, i * 0.5)} />
    ))}
  </>
);

const BlenderScene = ({ pet, art }: SceneProps) => (
  <>
    {pet}
    <motion.g animate={{ x: [-0.9, 0.9, -0.9] }} transition={loop(0.12)}>
      <BlenderProp live />
      <Paw art={art} x={40} y={110} /><Paw art={art} x={80} y={110} />
    </motion.g>
    {['🍓', '🍌', '🫐'].map((f, i) => (
      <motion.text key={f} x={[8, 112, 2][i]} y={[66, 60, 36][i]} fontSize="17" textAnchor="middle" animate={{ y: [0, -9, 0], rotate: [-12, 12, -12] }} transition={loop(1.2, i * 0.3)}>{f}</motion.text>
    ))}
  </>
);

/* ------------------------------ bảng tra ------------------------------ */

interface ItemArt {
  Prop: () => ReactNode;
  box: string;
  Scene: (p: SceneProps) => ReactNode;
  face: { eyes: EyeLook; mouth: MouthLook };
  /** Cảnh có mũ riêng nên tạm cất mũ bé đang đội. */
  ownHat?: true;
}

const JOLLY = { eyes: 'open', mouth: 'laugh' } as const;
const COSY = { eyes: 'joy', mouth: 'smile' } as const;

export const ITEM_ART: Record<string, ItemArt> = {
  drum: { Prop: DrumProp, box: '30 72 60 52', Scene: DrumScene, face: { eyes: 'joy', mouth: 'laugh' } },
  kite: { Prop: KiteProp, box: '-41 -26 82 82', Scene: KiteScene, face: JOLLY },
  trampoline: { Prop: TrampolineProp, box: '4 58 112 96', Scene: TrampolineScene, face: { eyes: 'joy', mouth: 'laugh' } },
  swing: { Prop: SwingProp, box: '-14 -20 148 140', Scene: SwingScene, face: JOLLY },
  skateboard: { Prop: () => <SkateboardProp />, box: '10 62 100 88', Scene: SkateboardScene, face: JOLLY },
  slide: { Prop: SlideProp, box: '-8 12 138 114', Scene: SlideScene, face: JOLLY },
  toothbrush: { Prop: ToothbrushProp, box: '-15 -28 62 52', Scene: ToothbrushScene, face: { eyes: 'joy', mouth: 'laugh' } },
  bubbles: { Prop: BubblesProp, box: '-24 -38 48 50', Scene: BubblesScene, face: { eyes: 'open', mouth: 'tiny' } },
  hairdryer: { Prop: HairdryerProp, box: '-32 -46 54 58', Scene: HairdryerScene, face: COSY },
  soap: { Prop: SoapProp, box: '-22 -24 44 40', Scene: SoapScene, face: JOLLY },
  flowers: { Prop: () => <FlowersProp />, box: '30 74 60 48', Scene: FlowersScene, face: COSY },
  book: { Prop: () => <BookProp />, box: '22 68 76 62', Scene: BookScene, face: JOLLY },
  teddy: { Prop: TeddyProp, box: '38 74 44 48', Scene: TeddyScene, face: COSY },
  telescope: { Prop: TelescopeProp, box: '-8 -28 70 76', Scene: TelescopeScene, face: JOLLY },
  toaster: { Prop: ToasterProp, box: '28 74 68 48', Scene: ToasterScene, face: JOLLY },
  pot: { Prop: PotProp, box: '22 74 76 54', Scene: PotScene, face: COSY, ownHat: true },
  blender: { Prop: () => <BlenderProp />, box: '34 74 52 48', Scene: BlenderScene, face: JOLLY },
};

/** Món đồ đứng một mình, dùng ở kệ và cửa hàng. */
export function ItemIcon({ id, size = 52 }: { id: string; size?: number }) {
  const a = ITEM_ART[id];
  if (!a) return null;
  return (
    <svg viewBox={a.box} width={size} height={size} aria-hidden data-prop={id}>
      <a.Prop />
    </svg>
  );
}
