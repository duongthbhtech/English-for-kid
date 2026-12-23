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

  useEffect(() => {
    if (!speechSupported) return;
    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      voiceRef.current =
        voices.find((v) => /en-US/i.test(v.lang) && /female|samantha|google us/i.test(v.name)) ??
        voices.find((v) => /en-US/i.test(v.lang)) ??
        voices.find((v) => /^en/i.test(v.lang)) ??
        null;
    };
    pickVoice();
    window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', pickVoice);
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
      u.onstart = () => setSpeaking(true);
      u.onend = () => {
        setSpeaking(false);
        opts.onEnd?.();
      };
      u.onerror = () => {
        setSpeaking(false);
        opts.onEnd?.();
      };
      window.speechSynthesis.speak(u);
    },
    [speechSupported],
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
      stopSpeaking,
      listen,
      stopListening,
      listening,
      speaking,
      speechSupported,
      recognitionSupported,
    }),
    [speak, stopSpeaking, listen, stopListening, listening, speaking, speechSupported, recognitionSupported],
  );
}
