import { Pause, Play, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useAudioClip } from '../../hooks/useAudioClip';

/** Tốc độ phát: chậm hẳn để bé nghe kịp, rồi về tốc độ thật của bản thu. */
const RATES = [0.75, 1] as const;

function clock(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

/**
 * Trình phát bản thu thật của sách. Cố ý KHÔNG tải sẵn: file nằm trong IndexedDB
 * của máy nên mở gần như tức thì, mà cũng không ngốn RAM khi bé chưa bấm nghe.
 */
export function AudioPlayer({
  url,
  onEnded,
  tone = 'indigo',
}: {
  url: string;
  onEnded?: () => void;
  tone?: 'indigo' | 'teal';
}) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const [total, setTotal] = useState(0);
  const [rate, setRate] = useState<(typeof RATES)[number]>(1);

  // Đổi bài thì trả trình phát về đầu, không để nó chạy tiếp bài cũ.
  useEffect(() => {
    setPlaying(false);
    setAt(0);
    setTotal(0);
  }, [url]);

  useEffect(() => {
    if (ref.current) ref.current.playbackRate = rate;
  }, [rate, url]);

  const toggle = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      el.playbackRate = rate;
      // Safari trả về promise bị từ chối nếu người dùng chưa chạm màn hình.
      void el.play().catch(() => setPlaying(false));
    } else {
      el.pause();
    }
  }, [rate]);

  const back5 = useCallback(() => {
    const el = ref.current;
    if (el) el.currentTime = Math.max(0, el.currentTime - 5);
  }, []);

  const light = tone === 'teal' ? 'text-teal-800' : 'text-indigo-800';
  const dim = tone === 'teal' ? 'text-teal-900/70' : 'text-indigo-900/70';

  return (
    <div data-testid="audio-player">
      <audio
        ref={ref}
        src={url}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setTotal(e.currentTarget.duration)}
        onEnded={() => {
          setPlaying(false);
          onEnded?.();
        }}
      />
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={playing ? 'Tạm dừng' : 'Nghe bản thu'}
          onClick={toggle}
          className="h-16 w-16 shrink-0 grid place-items-center rounded-full bg-white border-b-[6px] border-slate-300 active:border-b-0 active:translate-y-1.5"
        >
          {playing ? <Pause size={30} className={light} /> : <Play size={30} className={`ml-1 ${light}`} />}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className={`text-xs font-extrabold tabular-nums ${dim}`}>{clock(at)}</span>
            <input
              type="range"
              aria-label="Tua bản thu"
              min={0}
              max={total || 0}
              step={0.5}
              value={Math.min(at, total || 0)}
              onChange={(e) => {
                const v = Number(e.target.value);
                setAt(v);
                if (ref.current) ref.current.currentTime = v;
              }}
              className="flex-1 min-w-0 h-2 accent-white"
            />
            <span className={`text-xs font-extrabold tabular-nums ${dim}`}>{clock(total)}</span>
          </div>
          <div className="mt-1 flex items-center gap-1.5">
            <button
              type="button"
              onClick={back5}
              className={`min-h-[36px] px-3 py-1.5 rounded-full text-xs font-extrabold bg-white/80 ${light}`}
            >
              <RotateCcw size={13} className="inline -mt-0.5 mr-1" />
              Lùi 5 giây
            </button>
            {RATES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRate(r)}
                className={`min-h-[36px] px-3 py-1.5 rounded-full text-xs font-extrabold border-2 ${
                  rate === r ? `bg-white border-white ${light}` : `border-white/60 ${dim}`
                }`}
              >
                {r === 1 ? 'Tốc độ thật' : 'Chậm'}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Nút tròn nhỏ cho một câu hỏi nghe: bấm phát bản thu, bấm nữa thì dừng.
 * Dùng thay nút loa giọng máy khi câu hỏi đã có mp3.
 */
export function ClipButton({ url, label = 'Nghe bản thu' }: { url: string; label?: string }) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <>
      <audio
        ref={ref}
        src={url}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <button
        type="button"
        aria-label={playing ? 'Dừng bản thu' : label}
        onClick={() => {
          const el = ref.current;
          if (!el) return;
          if (el.paused) void el.play().catch(() => setPlaying(false));
          else el.pause();
        }}
        className="shrink-0 h-11 w-11 grid place-items-center rounded-full bg-teal-500 text-white border-b-4 border-teal-700 active:border-b-0 active:translate-y-1"
      >
        {playing ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
      </button>
    </>
  );
}

/** Bọc sẵn phần tra kho: chưa nạp file thì không vẽ gì, màn hình giữ nguyên như trước. */
export function ClipBlock({ audioKey, title }: { audioKey: string; title: string }) {
  const { url } = useAudioClip(audioKey);
  if (!url) return null;
  return (
    <div className="mb-2.5 rounded-3xl bg-gradient-to-br from-teal-200 to-emerald-300 border-b-[6px] border-black/15 p-4">
      <p className="mb-2 text-sm font-extrabold text-teal-900/80">🔊 {title}</p>
      <AudioPlayer url={url} tone="teal" />
    </div>
  );
}

/** Nút nghe cho một câu hỏi: ưu tiên mp3, không có thì lùi về giọng máy. */
export function QuestionAudio({
  audioKey,
  fallback,
}: {
  audioKey?: string;
  fallback: React.ReactNode;
}) {
  const { url } = useAudioClip(audioKey);
  if (url) return <ClipButton url={url} label="Nghe câu hỏi" />;
  return <>{fallback}</>;
}
