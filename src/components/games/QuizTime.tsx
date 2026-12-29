import { Picture } from '../ui/Picture';
import { motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { GameFrame } from '../ui/GameFrame';
import { SpeakerButton } from '../ui/SpeakerButton';
import { popConfetti } from '../../utils/celebrate';
import { DIFFICULTY } from '../../data/levels';
import { article, shuffle, vocabForLevel, type GameProps } from './types';


/** Listen to a word (or a sentence with a blank at level 3) and tap the matching picture. */
export function QuizTime({ topic, level, speech, sfx, onExit, onComplete }: GameProps) {
  const { speak, speakThen } = speech;
  const diff = DIFFICULTY[level];
  const ROUNDS = diff.rounds;
  const pool = useMemo(() => vocabForLevel(topic, level), [topic, level]);
  const optionCount = diff.options;
  const useSentence = level !== 'level1';

  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [wrongId, setWrongId] = useState<string | null>(null);

  const { answer, options } = useMemo(() => {
    const picks = shuffle(pool).slice(0, Math.min(optionCount, pool.length));
    return { answer: picks[Math.floor(Math.random() * picks.length)], options: shuffle(picks) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, pool, optionCount]);

  const prompt = useMemo(() => {
    if (!useSentence) return answer.word;
    return answer.sentence.replace(new RegExp(answer.word, 'i'), 'something');
  }, [answer, useSentence]);

  const speakPrompt = useCallback(() => {
    speak(useSentence ? `Which one? ${prompt}` : `Where is the ${answer.word}?`, { rate: 0.78 });
  }, [speak, useSentence, prompt, answer.word]);

  useEffect(() => {
    setPicked(null);
    setWrongId(null);
    const t = setTimeout(speakPrompt, 400);
    return () => clearTimeout(t);
  }, [round, speakPrompt]);

  const choose = useCallback(
    (id: string, word: string) => {
      if (picked) return;
      if (id === answer.id) {
        setPicked(id);
        sfx('correct');
        popConfetti();
        speakThen(
          `Yes! ${answer.word}. ${answer.sentence}`,
          () => {
            if (round + 1 >= ROUNDS) onComplete(3);
            else setRound((r) => r + 1);
          },
          { rate: 0.82 },
        );
      } else {
        sfx('wrong');
        setWrongId(id);
        speak(`That is ${article(word)} ${word}. Try again!`, { rate: 0.85 });
        setTimeout(() => setWrongId(null), 700);
      }
    },
    [picked, answer, sfx, speak, speakThen, round, onComplete, ROUNDS],
  );

  return (
    <GameFrame
      title="Nghe và chọn 🧠"
      hint="Nghe kỹ rồi bấm vào hình đúng nhé!"
      step={round}
      totalSteps={ROUNDS}
      onExit={onExit}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="w-full flex items-center justify-center gap-4 rounded-3xl bg-white/80 border-2 border-white p-4">
          <SpeakerButton size="lg" onClick={speakPrompt} />
          <div className="text-left">
            <p className="text-sm font-bold text-slate-500">
              {useSentence ? 'Từ nào còn thiếu trong câu?' : 'Hình nào đây?'}
            </p>
            <p className="text-xl sm:text-2xl font-extrabold text-slate-800">
              {useSentence ? answer.sentence.replace(new RegExp(answer.word, 'i'), '______') : '🔊 nghe nhé'}
            </p>
          </div>
        </div>

        <div className={`grid gap-3 w-full ${optionCount >= 5 ? 'grid-cols-3' : 'grid-cols-2'}`}>
          {options.map((opt) => {
            const isAnswer = picked === opt.id;
            const isWrong = wrongId === opt.id;
            return (
              <motion.button
                key={opt.id}
                type="button"
                aria-label={opt.word}
                whileTap={{ scale: 0.95 }}
                animate={isWrong ? { x: [0, -10, 10, -6, 0] } : { x: 0 }}
                transition={{ duration: 0.4 }}
                onClick={() => choose(opt.id, opt.word)}
                disabled={picked !== null}
                className={`min-h-[130px] rounded-3xl border-b-4 p-3 flex flex-col items-center justify-center gap-1 ${
                  isAnswer
                    ? 'bg-lime-200 border-lime-500 ring-4 ring-lime-300'
                    : 'bg-white border-slate-300 active:border-b-0 active:translate-y-1'
                }`}
              >
                <span className="text-6xl"><Picture emoji={opt.emoji} /></span>
                {diff.showWordLabels && (
                  <span className="text-base font-extrabold text-slate-700">{opt.word}</span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </GameFrame>
  );
}
