import { useEffect, useState } from 'react';
import { ARCADE_LINES, SHADOW_ROUNDS, SHADOW_SIZE, SHADOW_WORDS, starsForMistakes, vocab } from '../../data/arcade';
import { popConfetti } from '../../utils/celebrate';
import { shuffle } from '../games/types';
import { GameFrame } from '../ui/GameFrame';
import { DragPiece } from './DragPiece';
import type { ArcadeGameProps } from './types';

export function ShadowGame({ level, speech, sfx, onExit, onComplete }: ArcadeGameProps) {
  const { speak, speakThen } = speech;
  const [rounds] = useState(() => {
    const size = SHADOW_SIZE[level];
    // Đủ từ thì ba vòng không lặp lại hình nào.
    const words = shuffle(SHADOW_WORDS[level]);
    return Array.from({ length: SHADOW_ROUNDS }, (_, r) => {
      const set = Array.from({ length: size }, (_, i) => words[(r * size + i) % words.length]);
      return { pieces: shuffle(set), shadows: shuffle(set) };
    });
  });
  const [round, setRound] = useState(0);
  const [placed, setPlaced] = useState<string[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const { pieces, shadows } = rounds[round];

  useEffect(() => {
    const t = setTimeout(() => speak(ARCADE_LINES.shadow), 400);
    return () => clearTimeout(t);
  }, [speak]);

  const pick = (word: string) => {
    setPicked(word);
    speak(`${word}.`);
  };

  const drop = (word: string | null, shadow: string) => {
    if (!word || placed.includes(word) || placed.includes(shadow)) return;
    if (word !== shadow) {
      sfx('wrong');
      setMistakes((m) => m + 1);
      speak(ARCADE_LINES.oops);
      return;
    }
    sfx('correct');
    const next = [...placed, word];
    setPlaced(next);
    setPicked(null);
    if (next.length < pieces.length) return speak(`Yes! ${word}.`);
    popConfetti();
    speakThen(`${word}. Great job!`, () => {
      if (round + 1 >= SHADOW_ROUNDS) return onComplete(starsForMistakes(mistakes));
      setPlaced([]);
      setRound(round + 1);
    });
  };

  return (
    <GameFrame title="Ghép bóng 🧩" hint="Kéo hình vào đúng cái bóng" step={round} totalSteps={SHADOW_ROUNDS} onExit={onExit}>
      <div className="flex flex-col gap-5">
        <div className={`grid gap-3 rounded-3xl bg-violet-200 p-3 ${pieces.length === 4 ? 'grid-cols-2' : 'grid-cols-3'}`}>
          {shadows.map((word) => {
            const done = placed.includes(word);
            return (
              <button
                key={word}
                type="button"
                data-drop={word}
                aria-label={done ? word : `Bóng ${shadows.indexOf(word) + 1}`}
                onClick={() => (done ? speak(`${word}.`) : drop(picked, word))}
                className={`flex min-h-[116px] flex-col items-center justify-center rounded-3xl border-4 border-dashed p-1 ${done ? 'border-emerald-500 bg-emerald-50' : 'border-violet-400 bg-white'}`}
              >
                <span className="text-6xl leading-none" style={done ? undefined : { filter: 'brightness(0)', opacity: 0.6 }}>
                  {vocab(word).emoji}
                </span>
                {done && <span className="mt-1 text-sm font-extrabold leading-tight text-emerald-800">{word}</span>}
              </button>
            );
          })}
        </div>
        <div className="flex min-h-[100px] flex-wrap items-center justify-center gap-3">
          {pieces.filter((w) => !placed.includes(w)).map((word) => (
            <DragPiece key={word} label={word} picked={picked === word} onPick={() => pick(word)} onDrop={(s) => drop(word, s)}>
              {vocab(word).emoji}
            </DragPiece>
          ))}
        </div>
      </div>
    </GameFrame>
  );
}
