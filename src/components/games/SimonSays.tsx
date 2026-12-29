import { Picture } from '../ui/Picture';
import { motion } from 'framer-motion';
import { Hand } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { GameFrame } from '../ui/GameFrame';
import { SpeakerButton } from '../ui/SpeakerButton';
import { popConfetti } from '../../utils/celebrate';
import { DIFFICULTY } from '../../data/levels';
import { shuffle, vocabForLevel, type GameProps } from './types';


/**
 * Listening comprehension: obey only the commands that start with "Simon says".
 * Level 1 always says it, so the youngest kids just practise following instructions.
 */
export function SimonSays({ topic, level, speech, sfx, onExit, onComplete }: GameProps) {
  const { speak, speakThen } = speech;
  const pool = useMemo(() => vocabForLevel(topic, level), [topic, level]);
  const diff = DIFFICULTY[level];
  const ROUNDS = diff.rounds;
  const gridSize = diff.simonGrid;
  const trickChance = diff.simonTrickChance;

  const [round, setRound] = useState(0);
  const [status, setStatus] = useState<'idle' | 'right' | 'oops'>('idle');
  const [tappedId, setTappedId] = useState<string | null>(null);

  const { grid, target, isSimon } = useMemo(() => {
    const picks = shuffle(pool).slice(0, Math.min(gridSize, pool.length));
    return {
      grid: picks,
      target: picks[Math.floor(Math.random() * picks.length)],
      isSimon: Math.random() >= trickChance,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, pool, gridSize, trickChance]);

  const command = useMemo(
    () => (isSimon ? `Simon says: touch the ${target.word}` : `Touch the ${target.word}`),
    [isSimon, target.word],
  );

  const sayCommand = useCallback(() => speak(command, { rate: 0.76 }), [speak, command]);

  useEffect(() => {
    setStatus('idle');
    setTappedId(null);
    const t = setTimeout(sayCommand, 450);
    return () => clearTimeout(t);
  }, [round, sayCommand]);

  const advance = useCallback(() => {
    if (round + 1 >= ROUNDS) onComplete(4);
    else setRound((r) => r + 1);
  }, [round, onComplete, ROUNDS]);

  const succeed = useCallback(
    (praise: string) => {
      setStatus('right');
      sfx('correct');
      popConfetti();
      // Khen xong hẳn mới sang lệnh tiếp theo, nếu không câu khen bị cắt ngang.
      speakThen(praise, advance, { rate: 0.85 });
    },
    [sfx, speakThen, advance],
  );

  const fail = useCallback(
    (hint: string) => {
      setStatus('oops');
      sfx('wrong');
      speak(hint, { rate: 0.82 });
      setTimeout(() => setStatus('idle'), 1400);
    },
    [sfx, speak],
  );

  const handleTap = useCallback(
    (id: string, word: string) => {
      if (status !== 'idle') return;
      setTappedId(id);
      if (!isSimon) {
        fail('I did not say Simon says! Wait next time.');
        return;
      }
      if (id === target.id) succeed(`Great job! ${word}.`);
      else fail(`That is the ${word}. Listen again!`);
    },
    [status, isSimon, target.id, succeed, fail],
  );

  const handleWait = useCallback(() => {
    if (status !== 'idle') return;
    if (isSimon) fail('Simon said it! You can touch now.');
    else succeed('Perfect! I did not say Simon says.');
  }, [status, isSimon, fail, succeed]);

  if (!pool.length) {
    return (
      <GameFrame title="Simon Says 🙌" step={0} totalSteps={1} onExit={onExit}>
        <p className="text-center font-bold text-slate-500">Chủ đề này chưa có từ nào.</p>
      </GameFrame>
    );
  }

  return (
    <GameFrame
      title="Simon Says 🙌"
      hint={
        trickChance > 0
          ? 'Chỉ làm theo khi nghe “Simon says”. Nếu không có, bấm nút ✋ Chờ!'
          : 'Nghe Simon rồi bấm đúng hình nhé!'
      }
      step={round}
      totalSteps={ROUNDS}
      onExit={onExit}
      footer={
        trickChance > 0 ? (
          <div className="flex justify-center">
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              disabled={status !== 'idle'}
              onClick={handleWait}
              className="min-h-[64px] px-7 py-3 rounded-3xl bg-orange-200 border-b-4 border-orange-400 text-orange-900 text-xl font-extrabold active:border-b-0 active:translate-y-1 disabled:opacity-50"
            >
              <span className="flex items-center gap-2">
                <Hand size={26} /> Chờ đã! Simon chưa nói
              </span>
            </motion.button>
          </div>
        ) : undefined
      }
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-full flex items-center gap-3 rounded-3xl bg-white/80 border-2 border-white p-4">
          <motion.span
            animate={status === 'idle' ? { y: [0, -6, 0] } : { y: 0 }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="text-6xl shrink-0"
          >
            🧙
          </motion.span>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-extrabold uppercase tracking-wide text-violet-500">Simon</p>
            <p className="text-lg sm:text-xl font-extrabold text-slate-800 leading-snug">
              {level === 'level1' ? command : '🔊 Nghe kỹ nhé…'}
            </p>
          </div>
          <SpeakerButton size="md" onClick={sayCommand} />
        </div>

        <div className={`grid gap-3 w-full ${gridSize <= 4 ? 'grid-cols-2' : 'grid-cols-3'}`}>
          {grid.map((item) => {
            const isTapped = tappedId === item.id;
            return (
              <motion.button
                key={`${round}-${item.id}`}
                type="button"
                aria-label={item.word}
                whileTap={{ scale: 0.95 }}
                animate={isTapped && status === 'oops' ? { x: [0, -10, 10, -6, 0] } : { x: 0 }}
                transition={{ duration: 0.4 }}
                disabled={status !== 'idle'}
                onClick={() => handleTap(item.id, item.word)}
                className={`min-h-[110px] rounded-3xl border-b-4 p-2 flex flex-col items-center justify-center ${
                  isTapped && status === 'right'
                    ? 'bg-lime-200 border-lime-500 ring-4 ring-lime-300'
                    : 'bg-white border-slate-300 active:border-b-0 active:translate-y-1'
                }`}
              >
                <span className="text-5xl"><Picture emoji={item.emoji} /></span>
                {diff.showWordLabels && (
                  <span className="text-sm font-extrabold text-slate-700 mt-1">{item.word}</span>
                )}
              </motion.button>
            );
          })}
        </div>

        {status === 'right' && <p className="text-2xl font-extrabold text-emerald-600">Tuyệt vời! 🎉</p>}
        {status === 'oops' && <p className="text-xl font-extrabold text-orange-600">Nghe lại nào! 😊</p>}
      </div>
    </GameFrame>
  );
}
