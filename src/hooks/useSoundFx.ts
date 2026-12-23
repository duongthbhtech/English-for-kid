import { useCallback, useRef } from 'react';

export type SfxName = 'click' | 'correct' | 'wrong' | 'win' | 'pop' | 'flip';

let sharedCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedCtx) sharedCtx = new Ctor();
  if (sharedCtx.state === 'suspended') void sharedCtx.resume();
  return sharedCtx;
}

interface Note {
  freq: number;
  start: number;
  dur: number;
  type?: OscillatorType;
  gain?: number;
}

const RECIPES: Record<SfxName, Note[]> = {
  click: [{ freq: 660, start: 0, dur: 0.07, type: 'triangle', gain: 0.12 }],
  flip: [{ freq: 520, start: 0, dur: 0.06, type: 'sine', gain: 0.1 }],
  pop: [
    { freq: 300, start: 0, dur: 0.05, type: 'sine', gain: 0.18 },
    { freq: 900, start: 0.03, dur: 0.08, type: 'triangle', gain: 0.14 },
  ],
  correct: [
    { freq: 659.25, start: 0, dur: 0.12, type: 'sine', gain: 0.16 },
    { freq: 987.77, start: 0.1, dur: 0.18, type: 'sine', gain: 0.16 },
  ],
  // Soft "boop" — never harsh, per kid-friendly UX rules
  wrong: [
    { freq: 330, start: 0, dur: 0.12, type: 'sine', gain: 0.12 },
    { freq: 247, start: 0.1, dur: 0.16, type: 'sine', gain: 0.1 },
  ],
  win: [
    { freq: 523.25, start: 0, dur: 0.12, type: 'triangle', gain: 0.15 },
    { freq: 659.25, start: 0.11, dur: 0.12, type: 'triangle', gain: 0.15 },
    { freq: 783.99, start: 0.22, dur: 0.12, type: 'triangle', gain: 0.15 },
    { freq: 1046.5, start: 0.33, dur: 0.3, type: 'triangle', gain: 0.17 },
  ],
};

export function useSoundFx(muted: boolean) {
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const play = useCallback((name: SfxName) => {
    if (mutedRef.current) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    for (const note of RECIPES[name]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = note.type ?? 'sine';
      osc.frequency.setValueAtTime(note.freq, now + note.start);
      const peak = note.gain ?? 0.15;
      gain.gain.setValueAtTime(0.0001, now + note.start);
      gain.gain.exponentialRampToValueAtTime(peak, now + note.start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + note.start + note.dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + note.start);
      osc.stop(now + note.start + note.dur + 0.02);
    }
  }, []);

  return play;
}
