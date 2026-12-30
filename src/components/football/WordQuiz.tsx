import { useEffect, useRef, useState } from 'react';
import { makeQuestion, type QuizKind } from '../../data/footballQuiz';
import type { SfxName } from '../../hooks/useSoundFx';
import type { SpeechApi } from '../games/types';
import { SpeakerButton } from '../ui/SpeakerButton';

const ASK: Record<QuizKind, string> = {
  grammar: 'Chọn từ đúng để điền vào chỗ trống',
  meaning: 'Từ tiếng Anh nào điền vào chỗ trống?',
  read: 'Từ này nghĩa là gì?',
  listen: 'Nghe rồi chọn đúng từ vừa nghe',
};

const Gap = ({ text }: { text: string }) => {
  const [before, after] = text.split('____');
  return <>{before}<span aria-label="chỗ trống" className="mx-0.5 inline-block w-14 border-b-4 border-amber-500 align-baseline" />{after}</>;
};

/** Một câu hỏi tiếng Anh lớp 5. Đặt `key` khác nhau cho mỗi câu; `used` nhớ các câu đã hỏi để không lặp. */
export function WordQuiz({ used, muted, speech, sfx, onDone }: {
  used: string[];
  /** Đang tắt tiếng thì câu nghe chuyển thành câu hỏi nghĩa. */
  muted: boolean;
  speech: SpeechApi;
  sfx: (n: SfxName) => void;
  onDone: (right: boolean, id: string) => void;
}) {
  const [q] = useState(() => makeQuestion(used));
  const [picked, setPicked] = useState<string | null>(null);
  const alive = useRef(true);
  const { speak, speakThen } = speech;
  const kind = q.kind === 'listen' && muted ? 'meaning' : q.kind;

  useEffect(() => {
    alive.current = true;
    const t = kind === 'listen' || kind === 'read' ? setTimeout(() => speak(`${q.word}.`), 300) : undefined;
    return () => {
      alive.current = false;
      clearTimeout(t);
    };
  }, [kind, q, speak]);

  const pick = (option: string) => {
    if (picked) return;
    const right = option === q.answer;
    setPicked(option);
    sfx(right ? 'correct' : 'wrong');
    const from = Date.now();
    speakThen(q.say, () => {
      // Tắt tiếng thì câu nói xong ngay; vẫn phải để bé kịp đọc lời giải, nhất là khi sai.
      setTimeout(() => alive.current && onDone(right, q.id), Math.max(0, (right ? 1500 : 4000) - (Date.now() - from)));
    });
  };

  return (
    <div data-testid="word-quiz" data-answer={q.answer} data-kind={kind} className="rounded-3xl bg-white p-4 text-center">
      <p className="text-sm font-extrabold text-slate-600">{ASK[kind]}</p>
      <div className="my-3 grid min-h-[84px] place-items-center gap-1 text-slate-800">
        {kind === 'grammar' && <p className="text-xl font-extrabold leading-snug"><Gap text={q.gap} /></p>}
        {kind === 'meaning' && (
          <>
            <p className="text-2xl font-extrabold leading-tight">{q.meaningVi}</p>
            <p className="text-base font-bold leading-snug text-slate-600"><Gap text={q.gap} /></p>
          </>
        )}
        {kind === 'read' && (
          <>
            <p className="text-2xl font-extrabold leading-tight">{q.word}</p>
            <p className="text-base font-bold leading-snug text-slate-600">{q.say}</p>
          </>
        )}
        {kind === 'listen' && <SpeakerButton onClick={() => speak(`${q.word}.`)} />}
      </div>
      <div className="grid grid-cols-2 gap-2">
        {q.options.map((o) => {
          const look = !picked
            ? 'bg-sky-50 border-sky-300 active:translate-y-1 active:border-b-0'
            : o === q.answer
              ? 'bg-emerald-100 border-emerald-500'
              : o === picked
                ? 'bg-rose-100 border-rose-400'
                : 'bg-slate-50 border-slate-200 opacity-60';
          return (
            <button
              key={o}
              type="button"
              data-word={o}
              disabled={!!picked}
              onClick={() => pick(o)}
              className={`grid min-h-[58px] min-w-0 place-items-center break-words rounded-2xl border-b-4 px-2 py-2 text-lg font-extrabold leading-tight text-slate-800 ${look}`}
            >
              {o}
            </button>
          );
        })}
      </div>
      <div className="mt-2 min-h-[64px] text-sm leading-snug">
        {picked && (
          <>
            <p className="font-extrabold text-slate-800">{q.say}</p>
            <p className="font-bold text-slate-600">{q.note}</p>
          </>
        )}
      </div>
    </div>
  );
}
