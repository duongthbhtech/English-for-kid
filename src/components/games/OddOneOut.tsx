import { Picture } from '../ui/Picture';
import { motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { GameFrame } from '../ui/GameFrame';
import { SpeakerButton } from '../ui/SpeakerButton';
import { popConfetti } from '../../utils/celebrate';
import { DIFFICULTY } from '../../data/levels';
import { shuffle, vocabForLevel, type GameProps } from './types';


/** Three words belong to this topic, one sneaked in from another island. Spot the stranger. */
export function OddOneOut({ topic, level, speech, sfx, onExit, onComplete, otherVocab }: GameProps) {
  const { speak, speakThen } = speech;
  const pool = useMemo(() => vocabForLevel(topic, level), [topic, level]);
  const intruders = useMemo(
    () => otherVocab.filter((v) => v.levels.includes(level) && !pool.some((p) => p.id === v.id)),
    [otherVocab, level, pool],
  );
  const diff = DIFFICULTY[level];
  const ROUNDS = diff.rounds;
  const sameCount = Math.max(2, diff.options - 2);

  const [round, setRound] = useState(0);
  const [solvedId, setSolvedId] = useState<string | null>(null);
  const [wrongId, setWrongId] = useState<string | null>(null);

  const { items, oddId } = useMemo(() => {
    const same = shuffle(pool).slice(0, sameCount);
    const odd = intruders.length ? shuffle(intruders)[0] : shuffle(pool)[sameCount];
    const list = shuffle(odd ? [...same, odd] : same);
    return { items: list, oddId: odd?.id ?? '' };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, pool, intruders, sameCount]);

  useEffect(() => {
    setSolvedId(null);
    setWrongId(null);
    const t = setTimeout(() => speak(`Which one is different?`, { rate: 0.8 }), 350);
    return () => clearTimeout(t);
  }, [round, speak]);

  const choose = useCallback(
    (id: string, word: string) => {
      if (solvedId) return;
      if (id === oddId) {
        setSolvedId(id);
        sfx('correct');
        popConfetti();
        speakThen(`${word}. That one is different!`, () => {
          if (round + 1 >= ROUNDS) onComplete(3);
          else setRound((r) => r + 1);
        }, { rate: 0.85 });
      } else {
        sfx('wrong');
        speak(word, { rate: 0.85 });
        setWrongId(id);
        setTimeout(() => setWrongId(null), 650);
      }
    },
    [solvedId, oddId, speak, speakThen, sfx, round, onComplete, ROUNDS],
  );

  if (!oddId) {
    return (
      <GameFrame title="Tìm từ lạc 🔍" step={0} totalSteps={1} onExit={onExit}>
        <p className="text-center font-bold text-slate-500">Chủ đề này chưa đủ từ để chơi. Thử chủ đề khác nhé!</p>
      </GameFrame>
    );
  }

  return (
    <GameFrame
      title="Tìm từ lạc 🔍"
      hint={`Một từ không thuộc chủ đề “${topic.titleVi}” — bé tìm xem là từ nào!`}
      step={round}
      totalSteps={ROUNDS}
      onExit={onExit}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="flex items-center gap-3 rounded-3xl bg-white/80 border-2 border-white px-4 py-3">
          <span className="text-4xl">{topic.emoji}</span>
          <p className="text-lg font-extrabold text-slate-700">{topic.titleVi}</p>
          <SpeakerButton size="sm" onClick={() => speak('Which one is different?', { rate: 0.8 })} />
        </div>

        <div className={`grid gap-3 w-full ${items.length >= 5 ? 'grid-cols-3' : 'grid-cols-2'}`}>
          {items.map((item) => {
            const isSolved = solvedId === item.id;
            const isWrong = wrongId === item.id;
            return (
              <motion.button
                key={`${round}-${item.id}`}
                type="button"
                aria-label={item.word}
                whileTap={{ scale: 0.95 }}
                animate={isWrong ? { x: [0, -10, 10, -6, 0] } : { x: 0 }}
                transition={{ duration: 0.4 }}
                disabled={solvedId !== null}
                onClick={() => choose(item.id, item.word)}
                className={`min-h-[130px] rounded-3xl border-b-4 p-3 flex flex-col items-center justify-center gap-1 ${
                  isSolved
                    ? 'bg-lime-200 border-lime-500 ring-4 ring-lime-300'
                    : 'bg-white border-slate-300 active:border-b-0 active:translate-y-1'
                }`}
              >
                <span className="text-6xl"><Picture emoji={item.emoji} /></span>
                {diff.showWordLabels && (
                  <span className="text-base font-extrabold text-slate-700">{item.word}</span>
                )}
              </motion.button>
            );
          })}
        </div>

        {solvedId && <p className="text-2xl font-extrabold text-emerald-600">Đúng rồi! 🎯</p>}
      </div>
    </GameFrame>
  );
}
