import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { calmRate, pickEnglishVoice, splitForSpeech } from '../utils/speechVoice';
import { clipUrl, clipsFor, loadVoiceIndex, type VoiceName } from '../utils/voiceClips';

type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

export interface SpeakOptions {
  rate?: number;
  pitch?: number;
  /** Ai đọc, khi câu có bản thu sẵn. */
  voice?: VoiceName;
  /** Tốc độ phát bản thu. Bản thu vốn đã chậm nên để 1, trừ khi bé tự chọn chậm hơn. */
  clipRate?: number;
  onEnd?: () => void;
}

/** Tiếng im rất ngắn, để mở khoá thẻ audio trong lần chạm đầu tiên. */
const SILENCE = 'data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';

type RecognitionCtor = new () => SpeechRecognitionLike;

function getRecognitionCtor(): RecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function useSpeech(muted = false) {
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  /** Tăng mỗi lần có lượt đọc mới hoặc bị dừng, để bài dài đang đọc dở biết mà thôi. */
  const turnRef = useRef(0);
  /** Một thẻ audio dùng mãi: iOS chỉ cho phát tiếp trên đúng thẻ đã được bé chạm mở khoá. */
  const [audio] = useState(() => (typeof Audio === 'undefined' ? null : new Audio()));
  /** Kết thúc lượt bản thu đang phát dở, nếu có. */
  const endClipRef = useRef<(() => void) | null>(null);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  // Capability flags are constant for the lifetime of the tab, so freezing them here
  // keeps every useCallback below stable — effects in games depend on those identities.
  const [speechSupported] = useState(() => typeof window !== 'undefined' && 'speechSynthesis' in window);
  const [recognitionSupported] = useState(() => getRecognitionCtor() !== null);

  /**
   * Máy KHÔNG có giọng tiếng Anh nào.
   *
   * Lúc đó trình duyệt vẫn đọc, nhưng đọc bằng giọng mặc định của máy — máy cài
   * tiếng Việt sẽ đọc "butterfly" theo âm tiếng Việt. Dạy phát âm sai còn tệ hơn
   * là không đọc, nên phải báo cho người lớn biết mà cài thêm giọng.
   *
   * `null` = chưa biết (iOS trả danh sách rỗng ở lần gọi đầu, phải chờ sự kiện
   * `voiceschanged`), nên đừng cảnh báo vội.
   */
  const [englishVoiceMissing, setEnglishVoiceMissing] = useState<boolean | null>(null);

  useEffect(() => {
    if (!speechSupported) return;
    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      voiceRef.current = pickEnglishVoice(voices);
      if (voices.length) setEnglishVoiceMissing(voiceRef.current === null);
    };
    pickVoice();
    window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', pickVoice);
  }, [speechSupported]);

  const [clipsReady, setClipsReady] = useState(false);
  useEffect(() => {
    let alive = true;
    void loadVoiceIndex().then((ok) => alive && setClipsReady(ok));
    return () => {
      alive = false;
    };
  }, []);

  /** Dừng mọi tiếng đang đọc, cả bản thu lẫn giọng máy. */
  const silence = useCallback(() => {
    turnRef.current++;
    if (audio && !audio.paused) audio.pause();
    const end = endClipRef.current;
    endClipRef.current = null;
    // Báo xong sau một nhịp, giống giọng máy khi bị cancel().
    if (end) window.setTimeout(end, 0);
    if (speechSupported) window.speechSynthesis.cancel();
  }, [audio, speechSupported]);

  /**
   * Mở khoá âm thanh ở lần chạm đầu tiên.
   *
   * iOS/Safari chỉ cho phát giọng nói nếu lượt `speak()` ĐẦU TIÊN của tab xuất
   * phát từ một thao tác chạm thật. Nhiều chỗ trong app lại nói từ trong
   * `setTimeout` (ví dụ nhân vật chào ở game giao tiếp) — trên iPad những câu đó
   * im thin thít. Phát một câu rỗng, âm lượng 0 ngay trong lần chạm đầu để mở
   * khoá, rồi gỡ listener đi.
   */
  useEffect(() => {
    const unlock = () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      if (audio && audio.paused) {
        audio.src = SILENCE;
        // Bị chặn hoặc bị câu khác chen vào thì thôi, lần phát sau tự báo lỗi.
        audio.play()?.catch(() => {});
      }
      if (!speechSupported) return;
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      u.lang = 'en-US';
      window.speechSynthesis.speak(u);
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('touchstart', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
    };
  }, [audio, speechSupported]);

  /** Đọc bằng giọng máy, chậm rãi. Bài dài được đọc nối tiếp từng đoạn. */
  const speakWithDevice = useCallback(
    (text: string, opts: SpeakOptions) => {
      if (!speechSupported) {
        opts.onEnd?.();
        return;
      }
      const turn = turnRef.current;

      let voice = voiceRef.current;
      // Giọng trên mạng (như Google UK) im lặng khi mất mạng, nên lùi về giọng có sẵn trong máy.
      if (voice && !voice.localService && !navigator.onLine) {
        voice = pickEnglishVoice(window.speechSynthesis.getVoices().filter((v) => v.localService)) ?? voice;
      }
      const chunks = splitForSpeech(text);

      /**
       * Giữ nhịp cho câu dài, chạy xuyên suốt mọi đoạn của lượt đọc.
       *
       * Safari (và Chrome đời cũ) tự ngắt giọng sau khoảng 15 giây, nên các bài
       * nghe dài hay bị đứt giữa chừng. Gọi `resume()` đều đặn sẽ kéo nó chạy
       * tiếp; khi hàng đợi không ở trạng thái tạm dừng thì `resume()` không làm
       * gì cả, nên chỗ nào đang chạy ngon vẫn không bị ảnh hưởng.
       */
      const keepAlive = window.setInterval(() => {
        if (!window.speechSynthesis.speaking) {
          window.clearInterval(keepAlive);
          return;
        }
        window.speechSynthesis.resume();
      }, 7000);

      const speakChunk = (i: number) => {
        const u = new SpeechSynthesisUtterance(chunks[i]);
        u.lang = voice?.lang.replace('_', '-') ?? 'en-US';
        u.rate = calmRate(opts.rate);
        u.pitch = opts.pitch ?? 1;
        if (voice) u.voice = voice;
        const done = () => {
          window.clearInterval(keepAlive);
          setSpeaking(false);
          opts.onEnd?.();
        };

        u.onstart = () => setSpeaking(true);
        u.onend = () => {
          // Bị dừng giữa chừng thì Safari cũng bắn onend: không được đọc tiếp đoạn sau.
          if (turn === turnRef.current && i + 1 < chunks.length) {
            speakChunk(i + 1);
          } else {
            done();
          }
        };
        u.onerror = done;
        window.speechSynthesis.speak(u);
      };
      speakChunk(0);
    },
    [speechSupported],
  );

  /** Đọc tiếng Anh: có bản thu sẵn thì phát bản thu, không thì dùng giọng máy. */
  const speak = useCallback(
    (text: string, opts: SpeakOptions = {}) => {
      if (mutedRef.current || !text) {
        opts.onEnd?.();
        return;
      }
      silence();
      const clips = audio && clipsFor(text, opts.voice ?? 'narrator');
      if (!clips) {
        speakWithDevice(text, opts);
        return;
      }

      const turn = turnRef.current;
      const finish = () => {
        setSpeaking(false);
        opts.onEnd?.();
      };
      endClipRef.current = finish;

      const play = (i: number) => {
        const failed = () => {
          if (turn !== turnRef.current) return;
          // Mất mạng giữa chừng: đọc lại cả câu bằng giọng máy.
          turnRef.current++;
          endClipRef.current = null;
          speakWithDevice(text, opts);
        };
        audio.onended = () => {
          if (turn !== turnRef.current) return;
          if (i + 1 < clips.length) {
            play(i + 1);
          } else {
            endClipRef.current = null;
            finish();
          }
        };
        audio.onerror = failed;
        audio.src = clipUrl(clips[i]);
        // Đặt sau src: đổi src là trình duyệt trả tốc độ về mặc định.
        audio.playbackRate = opts.clipRate ?? 1;
        audio.play().catch(failed);
        // Tải sẵn câu kế để không khựng giữa hai câu.
        if (i + 1 < clips.length) void fetch(clipUrl(clips[i + 1])).catch(() => {});
      };
      setSpeaking(true);
      play(0);
    },
    [audio, silence, speakWithDevice],
  );

  /**
   * Nói xong HẲN rồi mới chạy `done`, kèm một nhịp nghỉ cho đỡ hụt hơi.
   *
   * Trước đây các game nói câu khen rồi chờ cứng 1700ms mới sang vòng mới, nhưng
   * câu khen ở cấp 3 dài hơn thế nhiều nên vòng mới gọi speak() -> cancel() ->
   * cắt ngang câu đang nói, nghe rất gấp gáp.
   *
   * Có mốc chờ tối đa để game không bao giờ đứng im nếu trình duyệt không bắn
   * sự kiện onend (Safari thỉnh thoảng bị), và `done` được bảo đảm chạy đúng
   * một lần.
   */
  const speakThen = useCallback(
    (text: string, done: () => void, opts: SpeakOptions & { pauseMs?: number } = {}) => {
      let fired = false;
      const finish = () => {
        if (fired) return;
        fired = true;
        done();
      };

      const pause = opts.pauseMs ?? 700;
      // Ước lượng rộng tay: ~150ms mỗi ký tự ở tốc độ chậm, tối thiểu 3.5s.
      const guard = window.setTimeout(finish, Math.max(3500, text.length * 150) + pause + 500);

      speak(text, {
        ...opts,
        onEnd: () => {
          window.setTimeout(() => {
            window.clearTimeout(guard);
            finish();
          }, pause);
        },
      });
    },
    [speak],
  );

  const stopSpeaking = useCallback(() => {
    silence();
    setSpeaking(false);
  }, [silence]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setListening(false);
  }, []);

  const listen = useCallback(
    (onResult: (transcript: string) => void, onError?: (err: string) => void) => {
      const Ctor = getRecognitionCtor();
      if (!Ctor) {
        onError?.('unsupported');
        return;
      }
      silence();
      recognitionRef.current?.abort();

      const rec = new Ctor();
      rec.lang = 'en-US';
      rec.continuous = false;
      rec.interimResults = false;
      rec.maxAlternatives = 3;
      rec.onresult = (e) => {
        const alts = e.results[0];
        const transcripts: string[] = [];
        for (let i = 0; i < alts.length; i++) transcripts.push(alts[i].transcript);
        onResult(transcripts.join(' | '));
      };
      rec.onerror = (e) => {
        setListening(false);
        onError?.(e.error);
      };
      rec.onend = () => setListening(false);
      recognitionRef.current = rec;
      try {
        rec.start();
        setListening(true);
      } catch {
        setListening(false);
        onError?.('start-failed');
      }
    },
    [silence],
  );

  useEffect(
    () => () => {
      turnRef.current++;
      endClipRef.current = null;
      if (audio && !audio.paused) audio.pause();
      recognitionRef.current?.abort();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    },
    [audio],
  );

  return useMemo(
    () => ({
      speak,
      speakThen,
      stopSpeaking,
      listen,
      stopListening,
      listening,
      speaking,
      speechSupported,
      recognitionSupported,
      // Có bản thu thì hầu như không cần giọng của máy nữa, khỏi cảnh báo.
      englishVoiceMissing: englishVoiceMissing && !clipsReady,
    }),
    [
      speak,
      speakThen,
      stopSpeaking,
      listen,
      stopListening,
      listening,
      speaking,
      speechSupported,
      recognitionSupported,
      englishVoiceMissing,
      clipsReady,
    ],
  );
}
