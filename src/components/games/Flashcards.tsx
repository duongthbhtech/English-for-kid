import { motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { GameFrame } from '../ui/GameFrame';
import { SpeakerButton } from '../ui/SpeakerButton';
import { BigButton } from '../ui/BigButton';
import { shuffle, vocabForLevel, type GameProps } from './types';

const MAX_CARDS = 6;

/** Gentle warm-up: flip through new words, no wrong answers possible. */
export function Flashcards({ topic, level, speech, sfx, onExit, onComplete }: GameProps) {
  const cards = useMemo(() => shuffle(vocabForLevel(topic, level)).slice(0, MAX_CARDS), [topic, level]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seen, setSeen] = useState<string[]>([]);

  const card = cards[Math.min(index, cards.length - 1)];
  const isLast = index >= cards.length - 1;

  useEffect(() => {
    setFlipped(false);
    setSeen((s) => (s.includes(card.id) ? s : [...s, card.id]));
    const t = setTimeout(() => speech.speak(`${card.word}. ${card.sentence}`, { rate: 0.78 }), 350);
    return () => clearTimeout(t);
  }, [card, speech]);

  const next = useCallback(() => {
    sfx('click');
    if (isLast) onComplete(2);
    else setIndex((i) => i + 1);
  }, [isLast, onComplete, sfx]);

  return (
    <GameFrame
      title="Thẻ học từ mới 📚"
      hint="Bấm vào thẻ để xem nghĩa tiếng Việt"
      step={seen.length}
      totalSteps={cards.length}
      onExit={onExit}
      footer={
        <div className="flex gap-3 justify-center">
          <BigButton
            variant="ghost"
            disabled={index === 0}
            onClick={() => {
              sfx('click');
              setIndex((i) => Math.max(0, i - 1));
            }}
          >
            ⬅️ Trước
          </BigButton>
          <BigButton variant="primary" onClick={next}>
            {isLast ? 'Xong rồi! 🎉' : 'Tiếp theo ➡️'}
          </BigButton>
        </div>
      }
    >
      <div className="flex flex-col items-center gap-4">
        <button
          type="button"
          aria-label={flipped ? card.meaningVi : card.word}
          onClick={() => {
            sfx('flip');
            setFlipped((f) => !f);
            if (!flipped) speech.speak(card.word, { rate: 0.7 });
          }}
          className="relative w-full max-w-sm aspect-[4/3]"
          style={{ perspective: 1000 }}
        >
          <motion.div
            className="absolute inset-0"
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.45 }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div
              className="absolute inset-0 rounded-[2rem] bg-white border-b-8 border-sky-300 flex flex-col items-center justify-center gap-2 p-4"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <span className="text-7xl sm:text-8xl">{card.emoji}</span>
              <span className="text-3xl sm:text-4xl font-extrabold text-slate-800">{card.word}</span>
              <span className="text-sm font-bold text-slate-400">👆 bấm để lật thẻ</span>
            </div>
            <div
              className="absolute inset-0 rounded-[2rem] bg-amber-100 border-b-8 border-amber-400 flex flex-col items-center justify-center gap-2 p-5 text-center"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <span className="text-5xl">{card.emoji}</span>
              <span className="text-2xl sm:text-3xl font-extrabold text-amber-900">{card.meaningVi}</span>
              <span className="text-base font-bold text-amber-700 leading-snug">“{card.sentence}”</span>
            </div>
          </motion.div>
        </button>

        <SpeakerButton size="lg" onClick={() => speech.speak(`${card.word}. ${card.sentence}`, { rate: 0.72 })} />
      </div>
    </GameFrame>
  );
}
