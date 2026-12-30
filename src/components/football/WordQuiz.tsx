import { useEffect, useRef, useState } from 'react';
import { makeQuestion } from '../../data/football';
import type { SfxName } from '../../hooks/useSoundFx';
import type { SkillLevel } from '../../types';
import type { SpeechApi } from '../games/types';
import { Picture } from '../ui/Picture';
import { SpeakerButton } from '../ui/SpeakerButton';

/** Một câu hỏi từ vựng. Đặt `key` khác nhau cho mỗi câu; `used` nhớ các từ đã hỏi để không lặp. */
export function WordQuiz({ level, used, speech, sfx, onDone }: {
  level: SkillLevel;
  used: string[];
  speech: SpeechApi;
  sfx: (n: SfxName) => void;
  onDone: (right: boolean, word: string) => void;
}) {
  const [q] = useState(() => makeQuestion(level, used));
  const [picked, setPicked] = useState<string | null>(null);
  const alive = useRef(true);
  const { speak, speakThen } = speech;
  const { answer, kind } = q;

  useEffect(() => {
    alive.current = true;
    const t = kind === 'listen' ? setTimeout(() => speak(`${answer.word}.`), 300) : undefined;
    return () => {
      alive.current = false;
      clearTimeout(t);
    };
  }, [kind, answer, speak]);

  const pick = (word: string) => {
    if (picked) return;
    const right = word === answer.word;
    setPicked(word);
    sfx(right ? 'correct' : 'wrong');
    const from = Date.now();
    speakThen(`${answer.word}. ${answer.say ?? ''}`.trim(), () => {
      // Tắt tiếng thì câu nói xong ngay; vẫn phải để bé kịp nhìn đáp án.
      setTimeout(() => alive.current && onDone(right, answer.word), Math.max(0, (right ? 900 : 1800) - (Date.now() - from)));
    });
  };

  return (
    <div data-testid="word-quiz" data-answer={answer.word} className="rounded-3xl bg-white p-4 text-center">
      <p className="text-sm font-extrabold text-slate-500">
        {kind === 'picture' ? 'Đây là gì?' : kind === 'listen' ? 'Nghe và chọn hình đúng' : 'Tiếng Anh nói thế nào?'}
      </p>
      <div className="my-3 grid min-h-[72px] place-items-center">
        {kind === 'picture' && <span className="text-6xl leading-none"><Picture emoji={answer.emoji} /></span>}
        {kind === 'meaning' && <span className="text-2xl font-extrabold text-slate-800">{answer.meaningVi}</span>}
        {kind === 'listen' && (
          <span className="flex items-center gap-3">
            <SpeakerButton size="sm" onClick={() => speak(`${answer.word}.`)} />
            <span className="text-2xl font-extrabold text-slate-800">{answer.word}</span>
          </span>
        )}
      </div>
      <div className={kind === 'listen' ? 'grid grid-cols-3 gap-2' : 'grid gap-2'}>
        {q.options.map((o) => {
          const look = !picked
            ? 'bg-sky-50 border-sky-300 active:translate-y-1 active:border-b-0'
            : o.word === answer.word
              ? 'bg-emerald-100 border-emerald-500'
              : o.word === picked
                ? 'bg-rose-100 border-rose-400'
                : 'bg-slate-50 border-slate-200 opacity-60';
          return (
            <button
              key={o.word}
              type="button"
              data-word={o.word}
              aria-label={kind === 'listen' ? `Hình ${q.options.indexOf(o) + 1}` : o.word}
              disabled={!!picked}
              onClick={() => pick(o.word)}
              className={`grid min-h-[54px] place-items-center rounded-2xl border-b-4 px-2 py-2 text-xl font-extrabold text-slate-800 ${look}`}
            >
              {kind === 'listen' ? <span className="text-5xl leading-tight"><Picture emoji={o.emoji} /></span> : o.word}
            </button>
          );
        })}
      </div>
      <p className="mt-2 min-h-[40px] text-sm font-bold leading-snug text-slate-600">
        {picked && (answer.say ? <>{answer.say}<br />{answer.sayVi}</> : `${answer.word}: ${answer.meaningVi}`)}
      </p>
    </div>
  );
}
