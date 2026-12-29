import { Picture } from '../ui/Picture';
import { motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { GameFrame } from '../ui/GameFrame';
import { SpeakerButton } from '../ui/SpeakerButton';
import { popConfetti } from '../../utils/celebrate';
import { DIFFICULTY } from '../../data/levels';
import { shuffle, vocabForLevel, type GameProps } from './types';


/** Phonics drill: one letter is punched out of the word, pick it from a few choices. */
export function MissingLetter({ topic, level, speech, sfx, onExit, onComplete }: GameProps) {
  const { speak, speakThen } = speech;
  const pool = useMemo(
    () => vocabForLevel(topic, level).filter((v) => v.word.replace(/\s/g, '').length >= 3),
    [topic, level],
  );
  const diff = DIFFICULTY[level];
  const ROUNDS = diff.rounds;
  const choiceCount = diff.options;

  const [round, setRound] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  /** How many of the holes are already filled, left to right. */
  const [filledHoles, setFilledHoles] = useState(0);

  // Shuffle once, then walk it — otherwise a fresh shuffle each round repeats words.
  const queue = useMemo(() => shuffle(pool), [pool]);

  const { item, letters, hiddenIndexes, choices } = useMemo(() => {
    const picked = queue[round % Math.max(1, queue.length)];
    const chars = picked.word.replace(/\s/g, '').toLowerCase().split('');
    // Never hide the first letter at level 1 — too hard without the initial sound.
    const minIdx = level === 'level1' ? 1 : 0;
    const holes = Math.min(diff.missingLetters, Math.max(1, chars.length - minIdx - 1));
    const idxs = shuffle(chars.map((_, i) => i).filter((i) => i >= minIdx))
      .slice(0, holes)
      .sort((a, b) => a - b);
    const answers = idxs.map((i) => chars[i]);
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
    const noise = shuffle(alphabet.filter((c) => !answers.includes(c))).slice(
      0,
      Math.max(1, choiceCount - answers.length),
    );
    return {
      item: picked,
      letters: chars,
      hiddenIndexes: idxs,
      choices: shuffle([...new Set([...answers, ...noise])]),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, queue, choiceCount, level, diff.missingLetters]);

  useEffect(() => {
    setSolved(false);
    setWrong(null);
    setFilledHoles(0);
    const t = setTimeout(() => speak(`${item.word}. ${item.word}`, { rate: 0.7 }), 350);
    return () => clearTimeout(t);
  }, [round, item, speak]);

  const choose = useCallback(
    (letter: string) => {
      if (solved) return;
      const expected = letters[hiddenIndexes[filledHoles]];
      if (letter !== expected) {
        sfx('wrong');
        setWrong(letter);
        setTimeout(() => setWrong(null), 600);
        return;
      }
      const nextFilled = filledHoles + 1;
      setFilledHoles(nextFilled);
      if (nextFilled < hiddenIndexes.length) {
        sfx('click');
        return;
      }
      setSolved(true);
      sfx('correct');
      popConfetti();
      speakThen(
        `${item.word}! ${item.sentence}`,
        () => {
          if (round + 1 >= ROUNDS) onComplete(3);
          else setRound((r) => r + 1);
        },
        { rate: 0.82 },
      );
    },
    [solved, letters, hiddenIndexes, filledHoles, sfx, speak, speakThen, item, round, onComplete, ROUNDS],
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
          <span className="text-7xl sm:text-8xl"><Picture emoji={item.emoji} /></span>
          <SpeakerButton size="lg" onClick={() => speak(item.word, { rate: 0.68 })} />
        </div>
        <p className="text-base font-bold text-slate-500">{item.meaningVi}</p>

        <div className="flex flex-wrap justify-center gap-2">
          {letters.map((ch, i) => {
            const holeAt = hiddenIndexes.indexOf(i);
            const hidden = holeAt >= 0 && holeAt >= filledHoles;
            const isActiveHole = holeAt === filledHoles;
            const justFilled = holeAt >= 0 && holeAt < filledHoles;
            return (
              <div
                key={`${round}-slot-${i}`}
                className={`h-16 w-14 sm:h-20 sm:w-16 grid place-items-center rounded-2xl border-b-4 text-3xl sm:text-4xl font-extrabold uppercase ${
                  hidden
                    ? isActiveHole
                      ? 'bg-amber-200 border-amber-500 text-amber-700 ring-4 ring-amber-200 animate-pulse'
                      : 'bg-slate-100 border-slate-300 text-slate-400'
                    : justFilled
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
