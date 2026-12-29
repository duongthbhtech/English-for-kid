import { motion } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, Languages, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AudioPlayer } from '../components/ui/AudioPlayer';
import { BigButton } from '../components/ui/BigButton';
import { voiceForSpeaker } from '../utils/voiceClips';
import { useAudioClip } from '../hooks/useAudioClip';
import { LEVEL_META } from '../data/levels';
import { listeningTracks } from '../data/listening';
import { grade5Tracks } from '../data/listeningGrade5';
import { bigCelebration, popConfetti } from '../utils/celebrate';
import type { SpeechApi } from '../components/games/types';
import type { SfxName } from '../hooks/useSoundFx';
import type { ListeningTrack, SkillLevel } from '../types';

interface Props {
  level: SkillLevel;
  speech: SpeechApi;
  sfx: (n: SfxName) => void;
  onBack: () => void;
  onFinish: (entry: { examId: string; title: string; kind: 'listening'; score: number; total: number }) => void;
}

/** Cao độ/tốc độ riêng cho từng vai để bé phân biệt được ai đang nói. */
const VOICE: Record<'adult' | 'child' | 'host', { pitch: number; rate: number }> = {
  adult: { pitch: 0.85, rate: 0.82 },
  child: { pitch: 1.45, rate: 0.88 },
  host: { pitch: 1.1, rate: 0.85 },
};

const SPEEDS = [0.6, 0.8, 1] as const;
/** Bản thu vốn đã chậm, nên chỉ kéo giãn nhẹ để tiếng không méo. */
const CLIP_RATE = { 0.6: 0.75, 0.8: 0.88, 1: 1 } as const;

/**
 * Nghỉ giữa hai lượt thoại, tính ở tốc độ bình thường. Trước để 320ms thì nghe như
 * hai người cướp lời nhau, bé chưa kịp hiểu câu trước đã sang câu sau. Chọn chậm lại
 * ngay cả khi điều đó làm cả bài dài thêm vài giây: mục đích là nghe hiểu, không phải
 * nghe cho nhanh. Tốc độ càng chậm thì khoảng nghỉ càng giãn ra theo.
 */
const LINE_GAP_MS = 900;

export function ListeningScreen({ level, speech, sfx, onBack, onFinish }: Props) {
  const { speak, stopSpeaking } = speech;
  const [track, setTrack] = useState<ListeningTrack | null>(null);

  if (!track) {
    const mine = listeningTracks.filter((t) => t.level === level);
    const others = listeningTracks.filter((t) => t.level !== level);
    return (
      <div className="mx-auto max-w-2xl px-3 py-5">
        <Head onBack={onBack} title="Nghe & Hiểu 🎧" subtitle={`Cấp ${LEVEL_META[level].label}`} />
        <p className="mb-4 text-base font-bold text-slate-500">
          Nghe đoạn hội thoại hoặc podcast, rồi trả lời câu hỏi. Bé có thể nghe chậm lại, nghe lại từng
          câu, và chỉ xem lời thoại khi cần.
        </p>
        {/* Để trên cùng: trên máy 360px, đặt dưới danh sách cấp của bé thì tiêu đề rơi
            xuống y≈960 — phải cuộn qua 3 bài mới thấy, nên bé tưởng là chưa có. */}
        <h2 className="mb-1 text-base font-extrabold text-rose-600">Thử thách lớp 5 🔥</h2>
        <p className="mb-2 text-sm font-bold text-slate-500">
          Đoạn dài hơn, nói nhanh hơn, câu hỏi phải suy luận. Chủ đề: bóng đá, game, vũ trụ, robot,
          làm video, cá mập, bóng rổ.
        </p>
        <TrackList tracks={grade5Tracks} onPick={(t) => { sfx('click'); setTrack(t); }} />

        <h2 className="mt-6 mb-2 text-base font-extrabold text-slate-500">
          Bài cấp {LEVEL_META[level].label} của bé
        </h2>
        <TrackList tracks={mine} onPick={(t) => { sfx('click'); setTrack(t); }} />
        {others.length > 0 && (
          <>
            <h2 className="mt-6 mb-2 text-base font-extrabold text-slate-500">Bài của cấp khác</h2>
            <TrackList tracks={others} onPick={(t) => { sfx('click'); setTrack(t); }} dim />
          </>
        )}
      </div>
    );
  }

  return (
    <Player
      track={track}
      speak={speak}
      stopSpeaking={stopSpeaking}
      sfx={sfx}
      onFinish={onFinish}
      onBack={() => {
        stopSpeaking();
        setTrack(null);
      }}
    />
  );
}

function TrackList({
  tracks,
  onPick,
  dim,
}: {
  tracks: ListeningTrack[];
  onPick: (t: ListeningTrack) => void;
  dim?: boolean;
}) {
  return (
    <div className="grid gap-2.5">
      {tracks.map((t) => (
        <motion.button
          key={t.id}
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => onPick(t)}
          className={`flex items-center gap-4 rounded-3xl bg-white border-b-4 border-slate-300 p-4 text-left active:border-b-0 active:translate-y-1 ${
            dim ? 'opacity-70' : ''
          }`}
        >
          <span className="text-4xl shrink-0">{t.emoji}</span>
          <span className="flex-1 min-w-0">
            <span className="flex items-center gap-1.5">
              <span className="text-xs font-extrabold uppercase tracking-wide text-violet-500">
                {t.kind === 'podcast' ? '🎙️ Podcast' : '💬 Hội thoại'}
              </span>
              <span className="text-xs font-bold text-slate-400">· ~{t.seconds}s</span>
              <span className="text-xs font-bold text-slate-400">· {LEVEL_META[t.level].emoji}</span>
            </span>
            <span className="block text-lg font-extrabold text-slate-800 leading-tight">{t.titleVi}</span>
            <span className="block text-sm font-bold text-slate-500">{t.title}</span>
          </span>
          <span className="text-xl shrink-0">▶️</span>
        </motion.button>
      ))}
    </div>
  );
}

function Player({
  track,
  speak,
  stopSpeaking,
  sfx,
  onBack,
  onFinish,
}: {
  track: ListeningTrack;
  speak: SpeechApi['speak'];
  stopSpeaking: () => void;
  sfx: (n: SfxName) => void;
  onBack: () => void;
  onFinish: (entry: { examId: string; title: string; kind: 'listening'; score: number; total: number }) => void;
}) {
  const [playing, setPlaying] = useState(false);
  const [lineIndex, setLineIndex] = useState(-1);
  const [speed, setSpeed] = useState<(typeof SPEEDS)[number]>(0.8);
  const [showText, setShowText] = useState(false);
  const [showVi, setShowVi] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  // Có mp3 thì ưu tiên bản thu thật; không có thì mọi thứ chạy như cũ.
  // Không khai báo audioKey thì id bài chính là khoá, nên bố mẹ chỉ cần đặt tên file
  // trùng id (vd g5-football-match.mp3) là bài đó có bản thu, khỏi sửa code.
  const { url: clipUrl } = useAudioClip(track.audioKey ?? track.id);

  // Dừng chuỗi đọc nếu người dùng bấm Dừng giữa chừng.
  const cancelRef = useRef(false);
  useEffect(() => () => {
    cancelRef.current = true;
    stopSpeaking();
  }, [stopSpeaking]);

  const speakLine = useCallback(
    (i: number, onEnd?: () => void) => {
      const line = track.lines[i];
      if (!line) return;
      const v = VOICE[line.voice];
      setLineIndex(i);
      speak(line.text, {
        rate: v.rate * speed,
        pitch: v.pitch,
        voice: voiceForSpeaker(line.speaker, line.voice),
        clipRate: CLIP_RATE[speed],
        onEnd,
      });
    },
    [track.lines, speak, speed],
  );

  const playFrom = useCallback(
    (start: number) => {
      cancelRef.current = false;
      setPlaying(true);
      const step = (i: number) => {
        if (cancelRef.current || i >= track.lines.length) {
          setPlaying(false);
          setLineIndex(-1);
          return;
        }
        speakLine(i, () => setTimeout(() => step(i + 1), Math.round(LINE_GAP_MS / speed)));
      };
      step(start);
    },
    [track.lines.length, speakLine, speed],
  );

  const stop = useCallback(() => {
    cancelRef.current = true;
    stopSpeaking();
    setPlaying(false);
    setLineIndex(-1);
  }, [stopSpeaking]);

  const check = useCallback(() => {
    stop();
    setChecked(true);
    const score = track.questions.filter((q) => answers[q.id] === q.answerId).length;
    if (score === track.questions.length) {
      sfx('win');
      bigCelebration();
    } else {
      sfx('correct');
      popConfetti();
    }
    onFinish({ examId: track.id, title: track.titleVi, kind: 'listening', score, total: track.questions.length });
  }, [stop, track.questions, answers, sfx, onFinish]);

  const answered = Object.keys(answers).length;
  const score = track.questions.filter((q) => answers[q.id] === q.answerId).length;

  return (
    <div className="mx-auto max-w-2xl px-3 py-5">
      <Head
        onBack={onBack}
        title={track.titleVi}
        subtitle={`${track.title} · ${track.kind === 'podcast' ? 'Podcast' : 'Hội thoại'} · ~${track.seconds}s`}
      />

      {/* ---- bản thu thật của sách, nếu bố mẹ đã nạp mp3 ---- */}
      {clipUrl && (
        <div className="mb-3 rounded-3xl bg-gradient-to-br from-teal-200 to-emerald-300 border-b-[6px] border-black/15 p-4">
          <p className="mb-2 text-sm font-extrabold text-teal-900/80">🔊 Bản thu thật của sách</p>
          <AudioPlayer url={clipUrl} tone="teal" />
        </div>
      )}

      {/* ---- trình phát bằng giọng máy ---- */}
      <div className="rounded-3xl bg-gradient-to-br from-indigo-200 to-violet-300 border-b-[6px] border-black/15 p-4">
        {clipUrl && (
          <p className="mb-2 text-sm font-extrabold text-indigo-900/70">
            Hoặc nghe bằng giọng máy — đọc chậm, tách từng câu
          </p>
        )}
        <div className="flex items-center justify-center gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            aria-label={playing ? 'Dừng' : 'Nghe cả bài'}
            onClick={() => (playing ? stop() : playFrom(0))}
            className="h-20 w-20 grid place-items-center rounded-full bg-white border-b-[6px] border-slate-300 text-indigo-700 active:border-b-0 active:translate-y-1.5"
          >
            {playing ? <Pause size={38} /> : <Play size={38} className="ml-1" />}
          </motion.button>
          <div className="text-left">
            <p className="text-sm font-extrabold text-indigo-900/70">
              {playing ? `Đang đọc câu ${lineIndex + 1}/${track.lines.length}` : 'Bấm để nghe cả bài'}
            </p>
            <div className="mt-1.5 flex items-center gap-1">
              <span className="text-xs font-extrabold text-indigo-900/60">Tốc độ:</span>
              {SPEEDS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSpeed(s);
                    if (playing) stop();
                  }}
                  className={`min-h-[36px] px-3 py-1.5 rounded-full text-xs font-extrabold border-2 ${
                    speed === s ? 'bg-white border-white text-indigo-800' : 'border-white/60 text-indigo-900/70'
                  }`}
                >
                  {s === 1 ? 'Bình thường' : s === 0.8 ? 'Chậm' : 'Rất chậm'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <Toggle on={showText} onClick={() => setShowText((v) => !v)} icon={showText ? <EyeOff size={16} /> : <Eye size={16} />}>
            {showText ? 'Ẩn lời thoại' : 'Xem lời thoại'}
          </Toggle>
          <Toggle on={showVi} onClick={() => setShowVi((v) => !v)} icon={<Languages size={16} />}>
            Bản dịch
          </Toggle>
        </div>
      </div>

      {/* ---- lời thoại ---- */}
      <div className="mt-4 flex flex-col gap-2">
        {track.lines.map((line, i) => {
          const active = lineIndex === i;
          return (
            <div
              key={`${track.id}-${i}`}
              className={`flex items-start gap-2.5 rounded-3xl border-2 p-3 transition-colors ${
                active ? 'border-violet-400 bg-violet-50' : 'border-slate-200 bg-white'
              }`}
            >
              <span className="text-3xl shrink-0">{line.emoji}</span>
              <div className="flex-1 min-w-0">
                {line.speaker && (
                  <p className="text-xs font-extrabold uppercase tracking-wide text-violet-500">{line.speaker}</p>
                )}
                {showText ? (
                  <p className="text-base sm:text-lg font-extrabold text-slate-800 leading-snug">{line.text}</p>
                ) : (
                  <p className="text-base font-extrabold text-slate-300 select-none">• • • • • • • •</p>
                )}
                {showVi && <p className="mt-0.5 text-sm font-bold text-slate-500">{line.textVi}</p>}
              </div>
              <button
                type="button"
                aria-label={`Nghe lại câu ${i + 1}`}
                onClick={() => {
                  stop();
                  setTimeout(() => speakLine(i, () => setLineIndex(-1)), 60);
                }}
                className="h-11 w-11 shrink-0 grid place-items-center rounded-2xl bg-sky-100 text-sky-700"
              >
                <Volume2 size={20} />
              </button>
            </div>
          );
        })}
      </div>

      {/* ---- câu hỏi ---- */}
      <h2 className="mt-6 mb-2 text-xl font-extrabold text-slate-700">
        Câu hỏi ({track.questions.length})
      </h2>
      <div className="flex flex-col gap-3">
        {track.questions.map((q, qi) => {
          const picked = answers[q.id];
          const right = picked === q.answerId;
          return (
            <div
              key={q.id}
              className={`rounded-3xl border-2 p-3.5 ${
                checked ? (right ? 'border-lime-400 bg-lime-50' : 'border-rose-300 bg-rose-50') : 'border-slate-200 bg-white'
              }`}
            >
              <p className="font-extrabold text-slate-800">
                {qi + 1}. {q.prompt}
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {q.choices.map((c) => {
                  const chosen = picked === c.id;
                  const isAnswer = c.id === q.answerId;
                  const tone = checked
                    ? isAnswer
                      ? 'bg-lime-200 border-lime-500 text-lime-900'
                      : chosen
                        ? 'bg-rose-200 border-rose-400 text-rose-900'
                        : 'bg-white border-slate-200 text-slate-500'
                    : chosen
                      ? 'bg-sky-200 border-sky-400 text-sky-950'
                      : 'bg-white border-slate-200 text-slate-700';
                  return (
                    <button
                      key={c.id}
                      type="button"
                      disabled={checked}
                      onClick={() => {
                        sfx('click');
                        setAnswers((a) => ({ ...a, [q.id]: c.id }));
                      }}
                      className={`min-h-[52px] flex items-center gap-2 text-left px-3 py-2.5 rounded-2xl border-2 font-extrabold ${tone}`}
                    >
                      {c.emoji && <span className="text-2xl shrink-0">{c.emoji}</span>}
                      <span className="flex-1 leading-snug">{c.label}</span>
                    </button>
                  );
                })}
              </div>
              {checked && (
                <p className="mt-2.5 rounded-2xl bg-white/80 border-2 border-slate-200 px-3 py-2 text-sm font-bold text-slate-600">
                  💡 {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col items-center gap-3">
        {checked ? (
          <>
            <p className="text-2xl font-extrabold text-slate-800">
              {score}/{track.questions.length} câu đúng {score === track.questions.length ? '🏆' : '💪'}
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <BigButton variant="ghost" onClick={onBack}>
                Bài khác
              </BigButton>
              <BigButton
                variant="primary"
                onClick={() => {
                  setChecked(false);
                  setAnswers({});
                  setShowText(false);
                  setShowVi(false);
                }}
              >
                <span className="flex items-center gap-2">
                  <RotateCcw size={20} /> Nghe lại
                </span>
              </BigButton>
            </div>
          </>
        ) : (
          <BigButton variant="primary" disabled={answered < track.questions.length} onClick={check}>
            {answered < track.questions.length
              ? `Còn ${track.questions.length - answered} câu chưa chọn`
              : 'Kiểm tra kết quả'}
          </BigButton>
        )}
      </div>
    </div>
  );
}

function Toggle({
  on,
  onClick,
  icon,
  children,
}: {
  on: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-[48px] flex items-center gap-1.5 px-4 py-2 rounded-2xl text-sm font-extrabold border-2 ${
        on ? 'bg-white border-white text-indigo-800' : 'border-white/60 text-indigo-900/70'
      }`}
    >
      {icon}
      {children}
    </button>
  );
}

function Head({ onBack, title, subtitle }: { onBack: () => void; title: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <button
        type="button"
        aria-label="Quay lại"
        onClick={onBack}
        className="h-12 w-12 shrink-0 grid place-items-center rounded-2xl bg-white border-b-4 border-slate-300 text-slate-600 active:border-b-0 active:translate-y-1"
      >
        <ArrowLeft size={26} strokeWidth={2.8} />
      </button>
      <div className="min-w-0">
        <h1 className="text-2xl font-extrabold text-slate-800 truncate">{title}</h1>
        <p className="text-sm font-bold text-slate-500 truncate">{subtitle}</p>
      </div>
    </div>
  );
}
