import { Picture } from '../ui/Picture';
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GameFrame } from '../ui/GameFrame';
import { popConfetti } from '../../utils/celebrate';
import { DIFFICULTY } from '../../data/levels';
import { shuffle, vocabForLevel, type GameProps } from './types';
import type { VocabItem } from '../../types';

interface Card {
  key: string;
  vocabId: string;
  kind: 'emoji' | 'word';
  item: VocabItem;
}

export function MemoryFlip({ topic, level, speech, sfx, onExit, onComplete }: GameProps) {
  const { speak, speakThen } = speech;

  // Chia bài đúng MỘT lần khi vào ván. Không dùng useMemo theo `topic`: chủ đề đổi giữa
  // chừng (vd. vừa tải nội dung mới) thì bài sẽ bị xáo ngay trước mắt bé.
  const [cards] = useState<Card[]>(() => {
    const picked = shuffle(vocabForLevel(topic, level)).slice(0, DIFFICULTY[level].memoryPairs);
    const deck = picked.flatMap<Card>((item) => [
      { key: `${item.id}-e`, vocabId: item.id, kind: 'emoji', item },
      { key: `${item.id}-w`, vocabId: item.id, kind: 'word', item },
    ]);
    return shuffle(deck);
  });
  // Đếm theo số bài thật: chủ đề ít từ thì vẫn thắng được.
  const pairCount = cards.length / 2;

  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [locked, setLocked] = useState(false);
  const [finished, setFinished] = useState(false);

  const matchedPairs = matched.length / 2;

  // `onComplete` đổi mỗi khi giọng đọc bắt đầu hay dừng, nên phải chặn: không thì effect
  // chạy lại và bé được cộng sao hai lần cho một ván.
  const rewarded = useRef(false);
  useEffect(() => {
    if (!finished || rewarded.current) return;
    rewarded.current = true;
    onComplete(3);
  }, [finished, onComplete]);

  const handleFlip = useCallback(
    (card: Card) => {
      if (locked || flipped.includes(card.key) || matched.includes(card.key)) return;
      sfx('flip');
      speak(card.item.word);
      const next = [...flipped, card.key];
      setFlipped(next);

      if (next.length === 2) {
        setLocked(true);
        const [a, b] = next.map((k) => cards.find((c) => c.key === k)!);
        if (a.vocabId === b.vocabId) {
          setTimeout(() => {
            sfx('correct');
            popConfetti();
            setMatched((m) => [...m, a.key, b.key]);
            setFlipped([]);
            // Giữ khoá tới khi đọc xong câu ví dụ, tránh bé lật tiếp làm cắt lời.
            // Cặp cuối thì đọc xong câu mới báo thắng, chứ không cắt ngang.
            const isLast = matched.length + 2 === cards.length;
            speakThen(
              `${a.item.word}. ${a.item.sentence}`,
              () => (isLast ? setFinished(true) : setLocked(false)),
              { pauseMs: 250 },
            );
          }, 450);
        } else {
          setTimeout(() => {
            sfx('wrong');
            setFlipped([]);
            setLocked(false);
          }, 850);
        }
      }
    },
    [locked, flipped, matched, cards, sfx, speak, speakThen],
  );

  return (
    <GameFrame
      title="Lật thẻ tìm cặp 🃏"
      hint="Tìm cặp hình và chữ giống nhau nhé!"
      step={matchedPairs}
      totalSteps={pairCount}
      onExit={onExit}
    >
      <div className="grid gap-2 sm:gap-3 grid-cols-4 sm:grid-cols-5 lg:grid-cols-8">
        {cards.map((card) => {
          const isOpen = flipped.includes(card.key) || matched.includes(card.key);
          const isDone = matched.includes(card.key);
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => handleFlip(card)}
              aria-label={isOpen ? card.item.word : 'Thẻ úp'}
              className="relative aspect-square min-h-[64px]"
              style={{ perspective: 800 }}
            >
              <motion.div
                className="absolute inset-0"
                animate={{ rotateY: isOpen ? 180 : 0 }}
                transition={{ duration: 0.35 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div
                  className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-400 to-fuchsia-500 border-b-4 border-violet-700 grid place-items-center text-3xl"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  ❓
                </div>
                <div
                  className={`absolute inset-0 rounded-3xl border-b-4 grid place-items-center p-1 text-center ${
                    isDone ? 'bg-lime-200 border-lime-500' : 'bg-white border-slate-300'
                  }`}
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  {card.kind === 'emoji' ? (
                    <span className="text-4xl sm:text-5xl"><Picture emoji={card.item.emoji} /></span>
                  ) : (
                    <span className="text-sm sm:text-lg font-extrabold text-slate-700 leading-tight break-words">
                      {card.item.word}
                    </span>
                  )}
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>
      <AnimatePresence>
        {pairCount > 0 && matchedPairs === pairCount && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 text-center text-2xl font-extrabold text-emerald-600"
          >
            Giỏi quá! 🎉
          </motion.p>
        )}
      </AnimatePresence>
    </GameFrame>
  );
}
