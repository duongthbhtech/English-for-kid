import { Picture } from '../ui/Picture';
import { motion } from 'framer-motion';
import { Lightbulb } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { GameFrame } from '../ui/GameFrame';
import { SpeakerButton } from '../ui/SpeakerButton';
import { BigButton } from '../ui/BigButton';
import { popConfetti } from '../../utils/celebrate';
import { DIFFICULTY } from '../../data/levels';
import { shuffle, vocabForLevel, type GameProps } from './types';


interface Tile {
  key: string;
  char: string;
}

export function SpellIt({ topic, level, speech, sfx, onExit, onComplete }: GameProps) {
  const { speak, speakThen } = speech;
  const diff = DIFFICULTY[level];
  const ROUNDS = Math.max(4, Math.round(diff.rounds * 0.7));
  const words = useMemo(
    () => shuffle(vocabForLevel(topic, level).filter((v) => v.word.replace(/\s/g, '').length <= 11)).slice(0, ROUNDS),
    [topic, level, ROUNDS],
  );

  const [round, setRound] = useState(0);
  const [filled, setFilled] = useState<Tile[]>([]);
  const [used, setUsed] = useState<string[]>([]);
  const [hintOn, setHintOn] = useState(false);
  const [shake, setShake] = useState(false);
  const [solved, setSolved] = useState(false);

  const current = words[Math.min(round, words.length - 1)];
  const letters = useMemo(() => current.word.replace(/\s/g, '').toLowerCase().split(''), [current]);

  const tiles = useMemo<Tile[]>(() => {
    const extras = diff.spellNoise;
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
    const noise = shuffle(alphabet.filter((c) => !letters.includes(c))).slice(0, extras);
    return shuffle([...letters, ...noise]).map((char, i) => ({ key: `${round}-${i}-${char}`, char }));
  }, [letters, diff.spellNoise, round]);

  useEffect(() => {
    setFilled([]);
    setUsed([]);
    setHintOn(false);
    setSolved(false);
    const t = setTimeout(() => speak(`${current.word}. ${current.word}`, { rate: 0.75 }), 300);
    return () => clearTimeout(t);
  }, [round, current, speak]);

  const nextChar = letters[filled.length];

  const handleTile = useCallback(
    (tile: Tile) => {
      if (solved || used.includes(tile.key)) return;
      if (tile.char === nextChar) {
        sfx('click');
        const nextFilled = [...filled, tile];
        setFilled(nextFilled);
        setUsed((u) => [...u, tile.key]);
        setHintOn(false);
        if (nextFilled.length === letters.length) {
          setSolved(true);
          sfx('correct');
          popConfetti();
          speakThen(`${current.word}. ${current.sentence}`, () => {
            if (round + 1 >= words.length) onComplete(3);
            else setRound((r) => r + 1);
          });
        }
      } else {
        sfx('wrong');
        setShake(true);
        setTimeout(() => setShake(false), 400);
      }
    },
    [solved, used, nextChar, filled, letters.length, sfx, speak, speakThen, current, round, words.length, onComplete],
  );

  const undo = useCallback(() => {
    if (solved || filled.length === 0) return;
    sfx('click');
    setFilled((f) => f.slice(0, -1));
    setUsed((u) => u.slice(0, -1));
  }, [solved, filled.length, sfx]);

  return (
    <GameFrame
      title="Xếp chữ ✏️"
      hint="Nghe từ rồi bấm chữ cái theo đúng thứ tự!"
      step={round + (solved ? 1 : 0)}
      totalSteps={words.length}
      onExit={onExit}
      footer={
        <div className="flex flex-wrap gap-3 justify-center">
          <BigButton variant="ghost" onClick={undo} disabled={solved || filled.length === 0}>
            ⬅️ Xoá
          </BigButton>
          <BigButton variant="secondary" onClick={() => { sfx('click'); setHintOn(true); }} disabled={solved}>
            <span className="flex items-center gap-2">
              <Lightbulb size={22} /> Gợi ý
            </span>
          </BigButton>
        </div>
      }
    >
      <div className="flex flex-col items-center gap-5">
        <motion.div
          animate={shake ? { x: [0, -10, 10, -6, 0] } : { x: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center gap-3 w-full"
        >
          <div className="flex items-center gap-4">
            <span className="text-7xl sm:text-8xl"><Picture emoji={current.emoji} /></span>
            <SpeakerButton size="lg" onClick={() => speak(current.word, { rate: 0.7 })} />
          </div>
          <p className="text-base font-bold text-slate-500">{current.meaningVi}</p>

          <div className="flex flex-wrap justify-center gap-2 mt-1">
            {letters.map((ch, i) => (
              <div
                key={`slot-${i}`}
                className={`h-14 w-12 sm:h-16 sm:w-14 grid place-items-center rounded-2xl border-b-4 text-2xl sm:text-3xl font-extrabold uppercase ${
                  filled[i]
                    ? 'bg-lime-200 border-lime-500 text-lime-900'
                    : 'bg-white/80 border-slate-300 text-slate-300'
                }`}
              >
                {filled[i] ? filled[i].char : '_'}
                <span className="sr-only">{ch}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2.5 max-w-xl">
          {tiles.map((tile) => {
            const isUsed = used.includes(tile.key);
            const isHinted = hintOn && !isUsed && tile.char === nextChar;
            return (
              <motion.button
                key={tile.key}
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => handleTile(tile)}
                disabled={isUsed || solved}
                className={`h-14 w-14 sm:h-16 sm:w-16 rounded-2xl border-b-4 text-2xl sm:text-3xl font-extrabold uppercase transition-colors ${
                  isUsed
                    ? 'bg-slate-200 border-slate-300 text-slate-400'
                    : isHinted
                      ? 'bg-amber-300 border-amber-500 text-amber-900 ring-4 ring-amber-200'
                      : 'bg-white border-slate-300 text-slate-700'
                } active:border-b-0 active:translate-y-1`}
              >
                {tile.char}
              </motion.button>
            );
          })}
        </div>

        {solved && <p className="text-2xl font-extrabold text-emerald-600">Chính xác! 🌟</p>}
      </div>
    </GameFrame>
  );
}
