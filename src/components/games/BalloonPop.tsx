import { Picture } from '../ui/Picture';
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GameFrame } from '../ui/GameFrame';
import { SpeakerButton } from '../ui/SpeakerButton';
import { popConfetti } from '../../utils/celebrate';
import { DIFFICULTY } from '../../data/levels';
import { shuffle, vocabForLevel, type GameProps } from './types';
import type { VocabItem } from '../../types';

const BALLOON_COLORS = ['bg-rose-400', 'bg-sky-400', 'bg-amber-400', 'bg-emerald-400', 'bg-violet-400', 'bg-orange-400'];

interface Balloon {
  id: string;
  item: VocabItem;
  left: number;
  delay: number;
  duration: number;
  color: string;
}

export function BalloonPop({ topic, level, speech, sfx, onExit, onComplete }: GameProps) {
  const { speak, speakThen } = speech;
  const diff = DIFFICULTY[level];
  const ROUNDS = diff.rounds;
  const pool = useMemo(() => vocabForLevel(topic, level), [topic, level]);
  const optionCount = diff.options;
  const showWord = diff.showWordLabels;

  const [round, setRound] = useState(0);
  const [popped, setPopped] = useState<string[]>([]);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const roundRef = useRef(0);

  const { target, balloons } = useMemo(() => {
    const picked = shuffle(pool).slice(0, Math.min(optionCount, pool.length));
    const t = picked[Math.floor(Math.random() * picked.length)];
    return {
      target: t,
      balloons: picked.map<Balloon>((item, i) => ({
        id: `${round}-${item.id}`,
        item,
        left: 6 + i * (88 / Math.max(1, picked.length - 1)),
        delay: i * 0.35,
        duration: (level === 'level1' ? 11 : level === 'level2' ? 8 : 6.5) + (i % 3) * 1.5,
        color: BALLOON_COLORS[i % BALLOON_COLORS.length],
      })),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, pool, optionCount, level]);

  // Read the target word aloud whenever a new round starts.
  useEffect(() => {
    roundRef.current = round;
    const t = setTimeout(() => speak(`Find the ${target.word}`, { rate: 0.8 }), 350);
    return () => clearTimeout(t);
  }, [round, target, speak]);

  const handlePop = useCallback(
    (b: Balloon) => {
      if (popped.includes(b.id)) return;
      if (b.item.id === target.id) {
        sfx('pop');
        popConfetti({ x: b.left / 100, y: 0.5 });
        setPopped((p) => [...p, b.id]);
        speakThen(`${b.item.word}! ${b.item.sentence}`, () => {
          if (round + 1 >= ROUNDS) onComplete(3);
          else setRound((r) => r + 1);
        });
      } else {
        sfx('wrong');
        setWrongId(b.id);
        speak('Oops, try again!', { rate: 0.9 });
        setTimeout(() => setWrongId(null), 600);
      }
    },
    [popped, target, sfx, speak, speakThen, round, onComplete, ROUNDS],
  );

  return (
    <GameFrame
      title="Bắt bóng bay 🎈"
      hint="Nghe từ rồi bấm đúng quả bóng!"
      step={round}
      totalSteps={ROUNDS}
      onExit={onExit}
    >
      <div className="flex flex-col h-full gap-3">
        <div className="flex items-center justify-center gap-4 rounded-3xl bg-white/80 border-2 border-white p-3">
          <SpeakerButton size="lg" onClick={() => speak(`Find the ${target.word}`, { rate: 0.8 })} />
          <div className="text-left">
            <p className="text-sm font-bold text-slate-500">Tìm quả bóng</p>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-800">
              {showWord ? target.word : '🔊 nghe nhé'}
            </p>
          </div>
        </div>

        <div className="relative flex-1 min-h-[320px] overflow-hidden rounded-3xl bg-gradient-to-b from-sky-200 to-sky-50 border-2 border-white">
          <AnimatePresence>
            {balloons.map((b) => {
              if (popped.includes(b.id)) return null;
              return (
                <motion.button
                  key={b.id}
                  type="button"
                  aria-label={b.item.word}
                  onClick={() => handlePop(b)}
                  initial={{ y: '110%' }}
                  animate={{
                    y: '-130%',
                    x: wrongId === b.id ? [0, -8, 8, -6, 0] : 0,
                  }}
                  exit={{ scale: 1.5, opacity: 0, transition: { duration: 0.2 } }}
                  transition={{
                    y: { duration: b.duration, delay: b.delay, repeat: Infinity, ease: 'linear' },
                    x: { duration: 0.35 },
                  }}
                  style={{ left: `${b.left}%` }}
                  className="absolute bottom-0 -translate-x-1/2"
                >
                  <div
                    className={`${b.color} h-20 w-[68px] sm:h-24 sm:w-20 rounded-[50%] grid place-items-center shadow-md border-2 border-white/60`}
                  >
                    <span className="text-3xl sm:text-4xl drop-shadow"><Picture emoji={b.item.emoji} /></span>
                  </div>
                  {showWord && (
                    <span className="block mt-1 text-xs sm:text-sm font-extrabold text-slate-700 bg-white/85 rounded-full px-2 py-0.5">
                      {b.item.word}
                    </span>
                  )}
                  <span className="block mx-auto w-px h-5 bg-slate-400/60" />
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </GameFrame>
  );
}
