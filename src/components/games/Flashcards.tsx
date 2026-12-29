import { Picture } from '../ui/Picture';
import { motion } from 'framer-motion';
import { useCallback, useMemo, useState } from 'react';
import { GameFrame } from '../ui/GameFrame';
import { SpeakerButton } from '../ui/SpeakerButton';
import { BigButton } from '../ui/BigButton';
import { DIFFICULTY } from '../../data/levels';
import { shuffle, vocabForLevel, type GameProps } from './types';

/**
 * Gentle warm-up: flip through new words, no wrong answers possible.
 * Audio is deliberately manual — it only plays when the child taps the speaker
 * or flips the card, never on its own.
 */
export function Flashcards({ topic, level, speech, sfx, onExit, onComplete }: GameProps) {
  const { speak } = speech;
  const limit = DIFFICULTY[level].flashcards;
  const cards = useMemo(() => shuffle(vocabForLevel(topic, level)).slice(0, limit), [topic, level, limit]);

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seen, setSeen] = useState<string[]>(() => (cards[0] ? [cards[0].id] : []));

  const card = cards[Math.min(index, cards.length - 1)];
  const isLast = index >= cards.length - 1;

  const go = useCallback(
    (delta: number) => {
      sfx('click');
      speech.stopSpeaking();
      setFlipped(false);
      setIndex((i) => {
        const next = Math.min(cards.length - 1, Math.max(0, i + delta));
        const nextCard = cards[next];
        if (nextCard) setSeen((s) => (s.includes(nextCard.id) ? s : [...s, nextCard.id]));
        return next;
      });
    },
    [sfx, speech, cards],
  );

  const next = useCallback(() => {
    if (isLast) {
      sfx('click');
      speech.stopSpeaking();
      onComplete(2);
    } else {
      go(1);
    }
  }, [isLast, sfx, speech, onComplete, go]);

  return (
    <GameFrame
      title="Thẻ học từ mới 📚"
      hint="Bấm 🔊 để nghe · bấm vào thẻ để xem nghĩa"
      step={seen.length}
      totalSteps={cards.length}
      onExit={onExit}
      footer={
        <div className="flex flex-wrap gap-3 justify-center">
          <BigButton variant="ghost" disabled={index === 0} onClick={() => go(-1)}>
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
            const nowFlipped = !flipped;
            setFlipped(nowFlipped);
            if (nowFlipped) speak(card.word, { rate: 0.7 });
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
              <span className="text-7xl sm:text-8xl"><Picture emoji={card.emoji} /></span>
              <span className="text-3xl sm:text-4xl font-extrabold text-slate-800">{card.word}</span>
              <span className="text-sm font-bold text-slate-400">👆 bấm để lật thẻ</span>
            </div>
            <div
              className="absolute inset-0 rounded-[2rem] bg-amber-100 border-b-8 border-amber-400 flex flex-col items-center justify-center gap-2 p-5 text-center"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <span className="text-5xl"><Picture emoji={card.emoji} /></span>
              <span className="text-2xl sm:text-3xl font-extrabold text-amber-900">{card.meaningVi}</span>
              <span className="text-base font-bold text-amber-700 leading-snug">“{card.sentence}”</span>
            </div>
          </motion.div>
        </button>

        <div className="flex items-center gap-3">
          <SpeakerButton size="lg" onClick={() => speak(card.word, { rate: 0.68 })} label="Nghe từ" />
          <SpeakerButton size="md" onClick={() => speak(card.sentence, { rate: 0.8 })} label="Nghe cả câu" />
        </div>
        <p className="text-xs font-bold text-slate-400">🔊 to = nghe từ · 🔊 nhỏ = nghe cả câu</p>
      </div>
    </GameFrame>
  );
}
