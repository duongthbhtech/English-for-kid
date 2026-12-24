import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, SkipForward } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { GameFrame } from '../ui/GameFrame';
import { SpeakerButton } from '../ui/SpeakerButton';
import { MicButton } from '../ui/MicButton';
import { BigButton } from '../ui/BigButton';
import { popConfetti } from '../../utils/celebrate';
import { matchSpeech } from '../../utils/speechMatcher';
import type { GameProps } from './types';
import type { DialogueOption } from '../../types';

type Phase = 'npc' | 'choose' | 'speak' | 'reply';

export function SpeakRoleplay({ topic, level, speech, sfx, onExit, onComplete }: GameProps) {
  const { speak, speakThen, listen, stopListening, listening, recognitionSupported } = speech;
  const steps = useMemo(() => topic.roleplay[level] ?? [], [topic, level]);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('npc');
  const [chosen, setChosen] = useState<DialogueOption | null>(null);
  const [feedback, setFeedback] = useState<string>('');
  const [heard, setHeard] = useState<string>('');
  const [micError, setMicError] = useState<string>('');

  const step = steps[Math.min(index, steps.length - 1)];
  const singleOption = step?.options.length === 1;

  // NPC speaks first on every turn; Level 1 jumps straight to the single target line.
  useEffect(() => {
    setPhase('npc');
    setChosen(null);
    setFeedback('');
    setHeard('');
    setMicError('');
    const t = setTimeout(() => {
      speak(step.npcText, {
        rate: 0.78,
        onEnd: () => {
          setPhase('choose');
          if (step.options.length === 1) setChosen(step.options[0]);
        },
      });
    }, 400);
    return () => clearTimeout(t);
  }, [index, step, speak]);

  const goNext = useCallback(() => {
    if (index + 1 >= steps.length) {
      onComplete(5);
    } else {
      setIndex((i) => i + 1);
    }
  }, [index, steps.length, onComplete]);

  const succeed = useCallback(
    (option: DialogueOption, note: string) => {
      sfx('correct');
      popConfetti();
      setFeedback(note);
      setPhase('reply');
      speakThen(option.npcReply, goNext, { rate: 0.8, pauseMs: 900 });
    },
    [sfx, speakThen, goNext],
  );

  const handleChoose = useCallback(
    (option: DialogueOption) => {
      sfx('click');
      setChosen(option);
      setHeard('');
      setFeedback('');
      setPhase('speak');
      speak(option.label, { rate: 0.75 });
    },
    [sfx, speak],
  );

  const handleMic = useCallback(() => {
    if (!chosen) return;
    if (listening) {
      stopListening();
      return;
    }
    setHeard('');
    setFeedback('🎤 Nói to lên nào…');
    listen(
      (transcript) => {
        setHeard(transcript.split(' | ')[0]);
        const best = transcript
          .split(' | ')
          .map((alt) => matchSpeech(alt, chosen.label, step.expectedKeywords))
          .sort((a, b) => Number(b.pass) - Number(a.pass) || b.similarity - a.similarity)[0];
        if (best.pass) {
          succeed(chosen, 'Phát âm tốt lắm! 👏');
        } else {
          sfx('wrong');
          setFeedback('Gần đúng rồi! Nghe lại rồi thử nữa nhé 😊');
          setTimeout(() => speak(chosen.label, { rate: 0.7 }), 500);
        }
      },
      (err) => {
        setMicError(err);
        setFeedback('');
      },
    );
  }, [chosen, listen, stopListening, listening, speak, step, succeed, sfx]);

  const handleSkip = useCallback(() => {
    if (!chosen) return;
    sfx('click');
    succeed(chosen, 'Bé đã đọc rồi! ✅');
  }, [chosen, sfx, succeed]);

  if (!step) {
    return (
      <GameFrame title="Thử thách giao tiếp 🎤" step={0} totalSteps={1} onExit={onExit}>
        <p className="text-center text-slate-500 font-bold">Chưa có hội thoại cho cấp độ này.</p>
      </GameFrame>
    );
  }

  const showMicPanel = phase === 'speak' || (phase === 'choose' && singleOption);
  const micBlocked = !recognitionSupported || micError !== '';

  return (
    <GameFrame
      title="Thử thách giao tiếp 🎤"
      hint={`Lượt ${index + 1}: nghe ${step.npcName} nói rồi trả lời`}
      step={index}
      totalSteps={steps.length}
      onExit={onExit}
    >
      <div className="flex flex-col items-center gap-4">
        {/* NPC */}
        <div className="flex items-end gap-3 w-full">
          <motion.div
            animate={phase === 'npc' || phase === 'reply' ? { y: [0, -8, 0] } : { y: 0 }}
            transition={{ repeat: phase === 'npc' || phase === 'reply' ? Infinity : 0, duration: 1.1 }}
            className="text-7xl sm:text-8xl shrink-0"
          >
            {step.npcEmoji}
          </motion.div>
          <div className="flex-1 relative rounded-3xl bg-white border-b-4 border-slate-300 p-4">
            <p className="text-xs font-extrabold uppercase tracking-wide text-violet-500">{step.npcName}</p>
            <p className="text-lg sm:text-2xl font-extrabold text-slate-800 leading-snug">
              {phase === 'reply' && chosen ? chosen.npcReply : step.npcText}
            </p>
            <div className="mt-2">
              <SpeakerButton
                size="sm"
                onClick={() =>
                  speak(phase === 'reply' && chosen ? chosen.npcReply : step.npcText, { rate: 0.78 })
                }
              />
            </div>
          </div>
        </div>

        {/* Options */}
        {phase === 'choose' && !singleOption && (
          <div className="w-full grid gap-2.5 sm:grid-cols-2">
            {step.options.map((opt) => (
              <motion.button
                key={opt.label}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => handleChoose(opt)}
                className="min-h-[64px] flex items-center gap-3 text-left px-4 py-3 rounded-3xl bg-sky-100 border-b-4 border-sky-400 text-sky-950 font-extrabold text-lg active:border-b-0 active:translate-y-1"
              >
                <span className="text-3xl shrink-0">{opt.emoji}</span>
                <span className="leading-snug">{opt.label}</span>
              </motion.button>
            ))}
          </div>
        )}

        {/* Speak panel */}
        <AnimatePresence>
          {showMicPanel && chosen && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="w-full flex flex-col items-center gap-3 rounded-3xl bg-amber-50 border-4 border-amber-200 p-4"
            >
              <p className="text-sm font-extrabold text-amber-700">Đọc to câu này nhé 👇</p>
              <div className="flex items-center gap-3">
                <span className="text-3xl">{chosen.emoji}</span>
                <p className="text-xl sm:text-2xl font-extrabold text-slate-800 text-center">{chosen.label}</p>
                <SpeakerButton size="sm" onClick={() => speak(chosen.label, { rate: 0.7 })} />
              </div>

              <MicButton
                listening={listening}
                supported={recognitionSupported && !micError}
                onClick={handleMic}
              />

              {heard && <p className="text-sm font-bold text-slate-500">Máy nghe được: “{heard}”</p>}
              {feedback && <p className="text-base font-extrabold text-emerald-700">{feedback}</p>}
              {micBlocked && (
                <p className="text-sm font-bold text-slate-500 text-center max-w-sm">
                  Trình duyệt này chưa cho dùng micro 😅 Bé cứ đọc to rồi bấm nút bên dưới nhé!
                </p>
              )}

              <div className="flex flex-wrap gap-2 justify-center">
                <BigButton variant="primary" onClick={handleSkip}>
                  <span className="flex items-center gap-2 text-base">
                    <CheckCircle2 size={22} /> Mình đã đọc rồi!
                  </span>
                </BigButton>
                <BigButton variant="ghost" onClick={() => speak(chosen.label, { rate: 0.65 })}>
                  <span className="flex items-center gap-2 text-base">
                    <SkipForward size={20} /> Nghe máy đọc
                  </span>
                </BigButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {phase === 'reply' && feedback && (
          <p className="text-2xl font-extrabold text-emerald-600">{feedback}</p>
        )}
      </div>
    </GameFrame>
  );
}
