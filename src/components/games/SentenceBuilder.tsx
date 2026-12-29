import { Picture } from '../ui/Picture';
import { motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { GameFrame } from '../ui/GameFrame';
import { SpeakerButton } from '../ui/SpeakerButton';
import { BigButton } from '../ui/BigButton';
import { popConfetti } from '../../utils/celebrate';
import { DIFFICULTY } from '../../data/levels';
import { shuffle, vocabForLevel, type GameProps } from './types';


interface WordChip {
  key: string;
  word: string;
}

export function SentenceBuilder({ topic, level, speech, sfx, onExit, onComplete }: GameProps) {
  const { speak, speakThen } = speech;
  const diff = DIFFICULTY[level];
  const ROUNDS = Math.max(4, Math.round(diff.rounds * 0.7));
  const items = useMemo(() => {
    const pool = vocabForLevel(topic, level).filter(
      (v) => v.sentence.split(' ').length <= diff.sentenceMaxWords,
    );
    return shuffle(pool.length >= 3 ? pool : vocabForLevel(topic, level)).slice(0, ROUNDS);
  }, [topic, level, diff.sentenceMaxWords, ROUNDS]);

  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<WordChip[]>([]);
  const [shake, setShake] = useState(false);
  const [solved, setSolved] = useState(false);

  const current = items[Math.min(round, items.length - 1)];
  const target = useMemo(() => current.sentence.replace(/\.$/, '').split(' '), [current]);

  // Decoy words come from other sentences in the topic and never fit the answer,
  // so the child has to read rather than just drain the tray.
  const chips = useMemo<WordChip[]>(() => {
    const lower = target.map((w) => w.toLowerCase());
    const decoyPool = topic.vocab
      .flatMap((v) => v.sentence.replace(/\.$/, '').split(' '))
      .filter((w) => w.length > 1 && !lower.includes(w.toLowerCase()));
    const decoys = shuffle([...new Set(decoyPool)]).slice(0, diff.sentenceDecoys);
    return shuffle([...target, ...decoys]).map((word, i) => ({ key: `${round}-${i}-${word}`, word }));
  }, [target, round, topic.vocab, diff.sentenceDecoys]);

  useEffect(() => {
    setPicked([]);
    setSolved(false);
    const t = setTimeout(() => speak(current.sentence, { rate: 0.8 }), 300);
    return () => clearTimeout(t);
  }, [round, current, speak]);

  const handleChip = useCallback(
    (chip: WordChip) => {
      if (solved || picked.some((p) => p.key === chip.key)) return;
      const expected = target[picked.length];
      if (chip.word.toLowerCase() === expected.toLowerCase()) {
        sfx('click');
        speak(chip.word, { rate: 0.95 });
        const next = [...picked, chip];
        setPicked(next);
        if (next.length === target.length) {
          setSolved(true);
          sfx('win');
          popConfetti();
          setTimeout(() => {
            speakThen(current.sentence, () => {
              if (round + 1 >= items.length) onComplete(3);
              else setRound((r) => r + 1);
            }, { rate: 0.85 });
          }, 400);
        }
      } else {
        sfx('wrong');
        setShake(true);
        setTimeout(() => setShake(false), 400);
      }
    },
    [solved, picked, target, sfx, speak, speakThen, current.sentence, round, items.length, onComplete],
  );

  const undo = useCallback(() => {
    if (solved || !picked.length) return;
    sfx('click');
    setPicked((p) => p.slice(0, -1));
  }, [solved, picked.length, sfx]);

  return (
    <GameFrame
      title="Đoàn tàu ghép câu 🚂"
      hint="Bấm các từ theo đúng thứ tự để thành câu!"
      step={round + (solved ? 1 : 0)}
      totalSteps={items.length}
      onExit={onExit}
      footer={
        <div className="flex justify-center">
          <BigButton variant="ghost" onClick={undo} disabled={solved || !picked.length}>
            ⬅️ Bỏ từ cuối
          </BigButton>
        </div>
      }
    >
      <div className="flex flex-col items-center gap-5">
        <div className="flex items-center gap-4">
          <span className="text-6xl sm:text-7xl"><Picture emoji={current.emoji} /></span>
          <SpeakerButton size="lg" onClick={() => speak(current.sentence, { rate: 0.8 })} />
        </div>

        <motion.div
          animate={shake ? { x: [0, -10, 10, -6, 0] } : { x: 0 }}
          transition={{ duration: 0.4 }}
          className={`w-full min-h-[86px] rounded-3xl border-4 border-dashed p-3 flex flex-wrap items-center justify-center gap-2 ${
            solved ? 'border-emerald-400 bg-emerald-50' : 'border-slate-300 bg-white/70'
          }`}
        >
          {picked.length === 0 ? (
            <span className="text-slate-400 font-bold">🚂 Ghép câu ở đây…</span>
          ) : (
            picked.map((chip) => (
              <motion.span
                key={chip.key}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="px-3 py-2 rounded-2xl bg-lime-200 border-b-4 border-lime-500 text-lg sm:text-xl font-extrabold text-lime-900"
              >
                {chip.word}
              </motion.span>
            ))
          )}
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2.5 max-w-2xl">
          {chips.map((chip) => {
            const isUsed = picked.some((p) => p.key === chip.key);
            return (
              <motion.button
                key={chip.key}
                type="button"
                whileTap={{ scale: 0.92 }}
                disabled={isUsed || solved}
                onClick={() => handleChip(chip)}
                className={`min-h-[56px] px-4 py-3 rounded-2xl border-b-4 text-lg sm:text-xl font-extrabold transition-colors ${
                  isUsed ? 'bg-slate-200 border-slate-300 text-slate-400' : 'bg-white border-slate-300 text-slate-700'
                } active:border-b-0 active:translate-y-1`}
              >
                {chip.word}
              </motion.button>
            );
          })}
        </div>

        {solved && <p className="text-2xl font-extrabold text-emerald-600">Tuyệt vời! 🎉</p>}
      </div>
    </GameFrame>
  );
}
