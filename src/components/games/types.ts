import type { SpeakOptions } from '../../hooks/useSpeech';
import type { SfxName } from '../../hooks/useSoundFx';
import type { SkillLevel, Topic, VocabItem } from '../../types';

export interface SpeechApi {
  speak: (text: string, opts?: SpeakOptions) => void;
  /** Nói xong hẳn rồi mới gọi `done` — dùng khi chuyển vòng để câu nói không bị cắt. */
  speakThen: (
    text: string,
    done: () => void,
    opts?: SpeakOptions & { pauseMs?: number },
  ) => void;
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

/**
 * Mạo từ a/an theo ÂM đầu, không theo chữ cái — app dạy tiếng Anh thì chính nó
 * không được nói sai ngữ pháp ("That is a ant").
 */
export function article(word: string): 'a' | 'an' {
  const w = word.trim().toLowerCase();
  // Chữ cái là nguyên âm nhưng đọc bằng phụ âm: university /j/, one /w/...
  if (/^(uni|use|user|usual|eu|ewe|one|once)/.test(w)) return 'a';
  // Phụ âm nhưng đọc bằng nguyên âm: hour, honest, heir...
  if (/^(hour|honest|honour|honor|heir)/.test(w)) return 'an';
  return /^[aeiou]/.test(w) ? 'an' : 'a';
}
