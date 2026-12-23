import { motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { GameFrame } from '../ui/GameFrame';
import { SpeakerButton } from '../ui/SpeakerButton';
import { popConfetti } from '../../utils/celebrate';
import { shuffle, vocabForLevel, type GameProps } from './types';

const ROUNDS = 6;

/** Phonics drill: one letter is punched out of the word, pick it from a few choices. */
export function MissingLetter({ topic, level, speech, sfx, onExit, onComplete }: GameProps) {
  const pool = useMemo(
    () => vocabForLevel(topic, level).filter((v) => v.word.replace(/\s/g, '').length >= 3),
    [topic, level],
  );
  const choiceCount = level === 'level1' ? 3 : 4;

  const [round, setRound] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);

  const { item, letters, hiddenIndex, choices } = useMemo(() => {
    const picked = shuffle(pool)[round % Math.max(1, pool.length)];
    const chars = picked.word.replace(/\s/g, '').toLowerCase().split('');
    // Never hide the first letter at level 1 — too hard without the initial sound.
    const minIdx = level === 'level1' ? 1 : 0;
    const idx = minIdx + Math.floor(Math.random() * Math.max(1, chars.length - minIdx));
    const correct = chars[idx];
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
    const noise = shuffle(alphabet.filter((c) => c !== correct)).slice(0, choiceCount - 1);
    return { item: picked, letters: chars, hiddenIndex: idx, choices: shuffle([correct, ...noise]) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, pool, choiceCount, level]);

  useEffect(() => {
    setSolved(false);
    setWrong(null);
    const t = setTimeout(() => speech.speak(`${item.word}. ${item.word}`, { rate: 0.7 }), 350);
    return () => clearTimeout(t);
  }, [round, item, speech]);

  const choose = useCallback(
    (letter: string) => {
      if (solved) return;
      if (letter === letters[hiddenIndex]) {
        setSolved(true);
        sfx('correct');
        popConfetti();
        speech.speak(`${item.word}! ${item.sentence}`, { rate: 0.82 });
        setTimeout(() => {
          if (round + 1 >= ROUNDS) onComplete(3);
          else setRound((r) => r + 1);
        }, 1800);
      } else {
        sfx('wrong');
        setWrong(letter);
        setTimeout(() => setWrong(null), 600);
      }
    },
    [solved, letters, hiddenIndex, sfx, speech, item, round, onComplete],
  );

  if (!pool.length) {
    return (
      <GameFrame title="Chữ cái trốn đâu rồi? 🔤" step={0} totalSteps={1} onExit={onExit}>
        <p className="text-center font-bold text-slate-500">Chủ đề này chưa có từ phù hợp.</p>
      </GameFrame>
    );
  }

  return (
    <GameFrame
      title="Chữ cái trốn đâu rồi? 🔤"
      hint="Nghe từ rồi chọn chữ cái còn thiếu"
      step={round + (solved ? 1 : 0)}
      totalSteps={ROUNDS}
      onExit={onExit}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="flex items-center gap-4">
          <span className="text-7xl sm:text-8xl">{item.emoji}</span>
          <SpeakerButton size="lg" onClick={() => speech.speak(item.word, { rate: 0.68 })} />
        </div>
        <p className="text-base font-bold text-slate-500">{item.meaningVi}</p>

        <div className="flex flex-wrap justify-center gap-2">
          {letters.map((ch, i) => {
            const hidden = i === hiddenIndex && !solved;
            return (
              <div
                key={`${round}-slot-${i}`}
                className={`h-16 w-14 sm:h-20 sm:w-16 grid place-items-center rounded-2xl border-b-4 text-3xl sm:text-4xl font-extrabold uppercase ${
                  hidden
                    ? 'bg-amber-100 border-amber-400 text-amber-500 animate-pulse'
                    : solved && i === hiddenIndex
                      ? 'bg-lime-200 border-lime-500 text-lime-900'
                      : 'bg-white border-slate-300 text-slate-700'
                }`}
              >
                {hidden ? '?' : ch}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {choices.map((letter) => (
            <motion.button
              key={`${round}-${letter}`}
              type="button"
              whileTap={{ scale: 0.9 }}
              animate={wrong === letter ? { x: [0, -8, 8, -5, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
              disabled={solved}
              onClick={() => choose(letter)}
              className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl bg-sky-100 border-b-4 border-sky-400 text-3xl sm:text-4xl font-extrabold uppercase text-sky-900 active:border-b-0 active:translate-y-1 disabled:opacity-50"
            >
              {letter}
            </motion.button>
          ))}
        </div>

        {solved && <p className="text-2xl font-extrabold text-emerald-600">Giỏi lắm! ⭐</p>}
      </div>
    </GameFrame>
  );
}
