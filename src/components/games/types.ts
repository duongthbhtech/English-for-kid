import type { SfxName } from '../../hooks/useSoundFx';
import type { SkillLevel, Topic, VocabItem } from '../../types';

export interface SpeechApi {
  speak: (text: string, opts?: { rate?: number; pitch?: number; onEnd?: () => void }) => void;
  stopSpeaking: () => void;
  listen: (onResult: (t: string) => void, onError?: (e: string) => void) => void;
  stopListening: () => void;
  listening: boolean;
  speaking: boolean;
  speechSupported: boolean;
  recognitionSupported: boolean;
}

export interface GameProps {
  topic: Topic;
  level: SkillLevel;
  speech: SpeechApi;
  sfx: (name: SfxName) => void;
  onExit: () => void;
  onComplete: (stars: number) => void;
  /** Vocabulary from the other topics — used as distractors by Odd One Out. */
  otherVocab: VocabItem[];
}

/** Deterministic-enough shuffle for small arrays. */
export function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function vocabForLevel(topic: Topic, level: SkillLevel) {
  return topic.vocab.filter((v) => v.levels.includes(level));
}
