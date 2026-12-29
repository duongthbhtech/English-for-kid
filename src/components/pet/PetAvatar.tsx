import { motion } from 'framer-motion';
import { useEffect, useState, type ReactNode } from 'react';
import type { PetArt } from '../../types';
import type { Outfit } from '../../utils/petWearing';
import {
  ArmsUp, Body, CX, GROUND, Head, INK, RIGS, Shape, eyeSpot, oval,
  type BodyPose, type EyeLook, type MouthLook,
} from './petParts';
import {
  BathBack, BathFront, BedBack, BedFront, EatFront, PLAY_BEAT, PlayBack, PlayFront, Sparkle,
  ToiletBack, ToiletBowl, ToiletFront,
} from './petScenes';
import { BodyWear, EGG_TORSO, torsoOf } from './petCostumes';
import { ITEM_ART } from './petItemScenes';
import { BackWear, FaceWear, HandWear, Hat, NeckWear } from './petWear';

/**
 * Thú cưng vẽ bằng SVG ngay trong code — không emoji, không file ảnh.
 *
 * Vì sao bỏ emoji: emoji do HỆ ĐIỀU HÀNH vẽ, nên 🐶 trên iPhone, Android và Windows
 * ra ba con khác hẳn nhau. Vẽ SVG thì mọi máy giống nhau và phóng to vẫn nét.
 *
 * File này chỉ ghép: petParts vẽ con thú, petScenes vẽ đạo cụ của từng hành động.
 */

export type PetStage = 0 | 1 | 2 | 3;
export type PetMood = 'happy' | 'ok' | 'sad';

/** Thú đang làm gì — quyết định tư thế, nét mặt và đạo cụ. */
export type PetDoing = 'eat' | 'bath' | 'sleep' | 'play' | 'toilet' | 'item' | null;

/** Rặn bấy lâu rồi mới "nhẹ cả người". */
const STRAIN_MS = 2000;

const FACES: Record<Exclude<PetDoing, null | 'item'>, { eyes: EyeLook; mouth: MouthLook }> = {
  eat: { eyes: 'joy', mouth: 'chew' },
  bath: { eyes: 'joy', mouth: 'laugh' },
  sleep: { eyes: 'sleep', mouth: 'tiny' },
  play: { eyes: 'open', mouth: 'laugh' },
  toilet: { eyes: 'strain', mouth: 'sad' },
};

function useBlink() {
  // Chớp mắt ngẫu nhiên 3–6 giây một lần cho đỡ như tượng.
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    let timer: number;
    const wait = () => {
      timer = window.setTimeout(() => {
        setBlink(true);
        timer = window.setTimeout(() => {
          setBlink(false);
          wait();
        }, 140);
      }, 3000 + Math.random() * 3000);
    };
    wait();
    return () => window.clearTimeout(timer);
  }, []);
  return blink;
}

/** Trứng chưa có người ngợm gì, nhưng bé mua đồ thì vẫn phải thấy đồ. */
const EGG_RIG = { hx: 32, hy: 20, cy: 40, bw: 32 };

function Egg({ art, size, hatching, wear, className }: { art: PetArt; size: number | string; hatching: boolean; wear: Outfit; className: string }) {
  const line = art.line ?? INK;
  const shell = 'M 60 18 C 82 18 94 52 94 74 C 94 97 79 110 60 110 C 41 110 26 97 26 74 C 26 52 38 18 60 18 z';
  return (
    <motion.svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      style={{ overflow: 'visible' }}
      aria-hidden
      animate={hatching ? { rotate: [-5, 5, -5] } : { rotate: [-1.5, 1.5, -1.5] }}
      transition={{ repeat: Infinity, duration: hatching ? 0.7 : 3 }}
    >
      <ellipse cx={CX} cy="112" rx="28" ry="4" fill="#000" opacity="0.12" />
      {wear.back && <BackWear id={wear.back} rig={EGG_RIG} />}
      <Shape d={shell} fill="#fff" halo />
      <path d={shell} fill={art.eggTint ?? '#fdf1dc'} />
      <path d="M 91 66 C 96 94 76 110 58 108 C 44 107 34 101 30 90 C 52 104 82 98 91 66 z" fill={art.shade} opacity="0.4" />
      {[[46, 82, 6], [66, 90, 5], [78, 70, 6], [58, 62, 4]].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill={art.body} stroke={art.shade} strokeWidth="1.4" />
      ))}
      <ellipse cx="46" cy="42" rx="5" ry="10" fill="#fff" opacity="0.85" transform="rotate(20 46 42)" />
      <Shape d={shell} fill="none" line={line} />
      {hatching && (
        <path d="M 28 62 l 11 8 l 9 -9 l 11 10 l 10 -10 l 11 9 l 12 -8" stroke={line} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {wear.body && <BodyWear id={wear.body} torso={EGG_TORSO} />}
      {wear.face && <FaceWear id={wear.face} y={56} dx={15} />}
      {wear.neck && <NeckWear id={wear.neck} y={82} />}
      {wear.hat && <Hat id={wear.hat} y={20} />}
      {wear.hand && <HandWear id={wear.hand} rig={EGG_RIG} />}
    </motion.svg>
  );
}

export function PetAvatar({
  art,
  stage,
  mood = 'ok',
  size = 160,
  hatching = false,
  doing = null,
  food = '🍖',
  item,
  wear = {},
  className = '',
}: {
  art: PetArt;
  stage: PetStage;
  mood?: PetMood;
  /** Số px, hoặc '100%' để vừa khung chứa. */
  size?: number | string;
  /** Hành động bé vừa bấm — thú diễn lại trong vài giây rồi về bình thường. */
  doing?: PetDoing;
  /** Món đang ăn, để thú ăn đúng thứ bé vừa cho. */
  food?: string;
  /** Món đồ đang chơi (id trong PET_ITEMS), dùng khi `doing` là 'item'. */
  item?: string;
  /** id món đang mặc ở từng vị trí, vẽ gắn vào người nên thú cử động thì đồ đi theo. */
  wear?: Outfit;
  /** Trứng sắp nở: nứt vỏ và lúc lắc. */
  hatching?: boolean;
  className?: string;
}) {
  const blink = useBlink();

  // Đi vệ sinh có hai nhịp: rặn đỏ mặt, rồi thở phào.
  const [relieved, setRelieved] = useState(false);
  useEffect(() => {
    if (doing !== 'toilet') return;
    const t = window.setTimeout(() => setRelieved(true), STRAIN_MS);
    return () => {
      window.clearTimeout(t);
      setRelieved(false);
    };
  }, [doing]);

  if (stage === 0) return <Egg art={art} size={size} hatching={hatching} wear={wear} className={className} />;

  const rig = RIGS[stage];
  const using = doing === 'item' && item ? ITEM_ART[item] : undefined;
  const straining = doing === 'toilet' && !relieved;
  let face: { eyes: EyeLook; mouth: MouthLook } =
    using ? using.face
    : doing && doing !== 'item' ? FACES[doing]
    : { eyes: 'open', mouth: mood === 'sad' ? 'sad' : 'smile' };
  if (doing === 'toilet' && relieved) face = { eyes: 'joy', mouth: 'smile' };
  if (blink && face.eyes === 'open') face = { ...face, eyes: 'joy' };

  const top = rig.cy - rig.hy;
  const pose: BodyPose = doing === 'play' || using ? 'armsUp' : doing === 'toilet' ? 'potty' : 'sit';
  // Tắm và ngủ thì cởi đồ ra; ngủ đã có mũ ngủ riêng.
  const dressed = doing !== 'bath' && doing !== 'sleep';

  // Ếch có mắt trên đỉnh đầu: đội mũ thì mắt tụt xuống mặt, không thì mũ che mất.
  const capped = !dressed || !!wear.hat;
  const head = (
    <>
      <Head art={art} rig={rig} {...face} sad={mood === 'sad' && !doing} flushed={straining} capped={capped} />
      {dressed && wear.face && <FaceWear id={wear.face} {...eyeSpot(art, rig, capped)} />}
      {dressed && wear.hat && !using?.ownHat && <Hat id={wear.hat} y={top} />}
    </>
  );
  // Ngồi bồn cầu mà mặc váy thì vướng, nên lúc đó cũng cởi áo.
  const clothed = dressed && doing !== 'toilet' && !!wear.body;
  const body = (
    <>
      <Body art={dressed && (wear.neck || clothed) ? { ...art, bow: undefined } : art} rig={rig} pose={pose} />
      {clothed && <BodyWear id={wear.body!} torso={torsoOf(rig)} />}
    </>
  );
  const neck = dressed && wear.neck && <NeckWear id={wear.neck} y={rig.cy + rig.hy} />;
  const halo = (
    <>
      <Body art={art} rig={rig} pose={pose} halo />
      <Head art={art} rig={rig} {...face} halo />
    </>
  );
  const back = dressed && wear.back && <BackWear id={wear.back} rig={rig} />;

  let scene: ReactNode;
  if (using) {
    scene = <using.Scene pet={<>{back}{halo}{body}{neck}{head}</>} art={art} rig={rig} />;
  } else if (doing === 'bath') {
    scene = (
      <>
        <BathBack />
        <motion.g style={{ originY: 1 }} animate={{ rotate: [-2.5, 2.5, -2.5] }} transition={{ repeat: Infinity, duration: 0.9 }}>
          {halo}{body}{head}
        </motion.g>
        <BathFront rig={rig} />
        {[-1, 1].map((s) => (
          <Shape key={s} d={oval(CX + s * 15, 80, 7, 5.5)} fill={art.limb ?? art.body} line={art.line} w={2.2} />
        ))}
      </>
    );
  } else if (doing === 'sleep') {
    scene = (
      <>
        <BedBack rig={rig} />
        <motion.g animate={{ y: [0, -1.5, 0] }} transition={{ repeat: Infinity, duration: 2.8 }}>{head}</motion.g>
        <BedFront rig={rig} paw={art.limb ?? art.body} line={art.line ?? INK} />
      </>
    );
  } else if (doing === 'toilet') {
    scene = (
      <>
        <ToiletBack />
        <ToiletBowl />
        <motion.g
          style={{ originY: 1 }}
          animate={straining ? { x: [-0.8, 0.8, -0.8], scaleY: [1, 0.97, 1] } : { x: 0, scaleY: [1, 1.03, 1] }}
          transition={{ repeat: Infinity, duration: straining ? 0.18 : 1.6 }}
        >
          <g transform={`translate(${CX} 93) scale(0.76) translate(${-CX} ${-GROUND})`}>
            {back}{body}{neck}{head}
          </g>
        </motion.g>
        <ToiletFront relieved={relieved} />
      </>
    );
  } else if (doing === 'play') {
    const k = 0.86;
    scene = (
      <>
        <PlayBack />
        <motion.g
          style={{ originY: 1 }}
          animate={{ scaleY: [0.94, 1.04, 0.94], scaleX: [1.04, 0.98, 1.04] }}
          transition={{ repeat: Infinity, duration: PLAY_BEAT }}
        >
          <g transform={`translate(${CX} ${GROUND}) scale(${k}) translate(${-CX} ${-GROUND})`}>
            {back}{halo}{body}{neck}{head}
            <ArmsUp art={art} rig={rig} />
          </g>
        </motion.g>
        <PlayFront headTop={GROUND - (GROUND - top + (wear.hat ? 18 : 0)) * k} />
      </>
    );
  } else {
    scene = (
      <>
        <ellipse cx={CX} cy={GROUND + 2} rx={rig.bw * 1.5} ry="4.5" fill="#6bb6d6" opacity="0.45" />
        <motion.g
          style={{ originY: 1 }}
          animate={{ scaleY: doing === 'eat' ? [1, 0.97, 1] : [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: doing === 'eat' ? 0.4 : 2.6 }}
        >
          {back}{halo}{body}{neck}{head}
        </motion.g>
        {!doing && wear.hand && <HandWear id={wear.hand} rig={rig} />}
        {doing === 'eat' && <EatFront rig={rig} food={food} />}
        {!doing && mood === 'happy' && (
          <>
            <Sparkle x={12} y={top + 2} r={5} />
            <Sparkle x={110} y={top + 8} r={4} delay={0.4} />
            <Sparkle x={10} y={GROUND - 24} r={3.5} delay={0.8} />
          </>
        )}
      </>
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      style={{ overflow: 'visible' }}
      aria-hidden
      data-doing={doing ?? 'idle'}
      data-item={using ? item : undefined}
    >
      {scene}
    </svg>
  );
}
