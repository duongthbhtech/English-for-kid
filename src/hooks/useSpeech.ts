import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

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
      voiceRef.current =
        voices.find((v) => /en-US/i.test(v.lang) && /female|samantha|google us/i.test(v.name)) ??
        voices.find((v) => /en-US/i.test(v.lang)) ??
        voices.find((v) => /^en/i.test(v.lang)) ??
        null;
      if (voices.length) setEnglishVoiceMissing(voiceRef.current === null);
    };
    pickVoice();
    window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', pickVoice);
  }, [speechSupported]);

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
    if (!speechSupported) return;
    const unlock = () => {
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      u.lang = 'en-US';
      window.speechSynthesis.speak(u);
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('touchstart', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
    };
  }, [speechSupported]);

  /** Read English text out loud, slowed down for young learners. */
  const speak = useCallback(
    (text: string, opts: { rate?: number; pitch?: number; onEnd?: () => void } = {}) => {
      if (!speechSupported || mutedRef.current || !text) {
        opts.onEnd?.();
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = opts.rate ?? 0.85;
      u.pitch = opts.pitch ?? 1.15;
      if (voiceRef.current) u.voice = voiceRef.current;
      /**
       * Giữ nhịp cho câu dài.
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
      const done = () => {
        window.clearInterval(keepAlive);
        setSpeaking(false);
        opts.onEnd?.();
      };

      u.onstart = () => setSpeaking(true);
      u.onend = done;
      u.onerror = done;
      window.speechSynthesis.speak(u);
    },
    [speechSupported],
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
    (text: string, done: () => void, opts: { rate?: number; pitch?: number; pauseMs?: number } = {}) => {
      let fired = false;
      const finish = () => {
        if (fired) return;
        fired = true;
        done();
      };

      const pause = opts.pauseMs ?? 700;
      // Ước lượng rộng tay: ~95ms mỗi ký tự ở tốc độ chậm, tối thiểu 2.5s.
      const guard = window.setTimeout(finish, Math.max(2500, text.length * 95) + pause + 500);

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
    if (speechSupported) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, [speechSupported]);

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
      if (speechSupported) window.speechSynthesis.cancel();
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
    [speechSupported],
  );

  useEffect(
    () => () => {
      recognitionRef.current?.abort();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    },
    [],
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
      englishVoiceMissing,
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
    ],
  );
}
