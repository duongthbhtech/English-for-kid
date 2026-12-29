import { describe, expect, it } from 'vitest';
import voiceIndex from '../../../public/voice/index.json';
import { strokesOf } from '../../components/arcade/letterStrokes';
import { clipId, splitSentences } from '../../utils/voiceClips';
import { mergeProgress } from '../../utils/mergeProgress';
import { defaultProgress } from '../../hooks/useProgress';
import {
  CAFE, CATCH_WORDS, HIDE_ANIMALS, HIDE_SPOTS, LETTER_WORDS, SHADOW_SIZE, SHADOW_WORDS, SORT_GROUPS, SORT_SIZE,
  TRACE_WORDS, arcadeVoiceLines, vocab,
} from '../arcade';
import { LEVELS } from '../levels';

describe('Khu trò chơi', () => {
  it('mọi từ đều có trong topics và trong một game không có hai hình trùng nhau', () => {
    for (const level of LEVELS) {
      const lists = [
        CATCH_WORDS[level], HIDE_ANIMALS[level], SHADOW_WORDS[level],
        CAFE[level].menu.map((d) => d.word), SORT_GROUPS.flatMap((g) => g.words[level]),
      ];
      for (const words of lists) {
        const emojis = words.map((w) => vocab(w).emoji);
        expect(new Set(emojis).size, `${level}: ${words.join(', ')}`).toBe(words.length);
      }
    }
    for (const w of [...Object.values(LETTER_WORDS), ...TRACE_WORDS]) expect(vocab(w).emoji).toBeTruthy();
  });

  it('đủ từ cho mỗi ván, đủ chỗ trốn', () => {
    for (const level of LEVELS) {
      expect(HIDE_ANIMALS[level].length).toBeLessThanOrEqual(HIDE_SPOTS.length);
      expect(SHADOW_WORDS[level].length).toBeGreaterThanOrEqual(SHADOW_SIZE[level]);
      expect(SORT_GROUPS.length).toBeGreaterThanOrEqual(SORT_SIZE[level].groups);
      for (const g of SORT_GROUPS) expect(g.words[level].length).toBeGreaterThanOrEqual(SORT_SIZE[level].each);
    }
  });

  it('có đủ nét cho 26 chữ hoa, chữ thường và các từ tập viết', () => {
    for (const l of Object.keys(LETTER_WORDS)) {
      expect(strokesOf(l).length, l).toBeGreaterThan(0);
      expect(strokesOf(l.toUpperCase()).length, l.toUpperCase()).toBeGreaterThan(0);
    }
    expect(Object.keys(LETTER_WORDS)).toHaveLength(26);
    for (const w of TRACE_WORDS) for (const c of w) expect(strokesOf(c).length).toBeGreaterThan(0);
  });

  it('mọi câu đều đã thu giọng Mỹ', () => {
    const recorded = new Set(voiceIndex as string[]);
    const words = [
      ...LEVELS.flatMap((l) => [...CATCH_WORDS[l], ...HIDE_ANIMALS[l], ...SHADOW_WORDS[l], ...CAFE[l].menu.map((d) => d.word)]),
      ...SORT_GROUPS.flatMap((g) => Object.values(g.words).flat()), ...Object.values(LETTER_WORDS), ...TRACE_WORDS,
    ].map((w) => `${w}.`);
    const missing = [...arcadeVoiceLines(), ...words].flatMap(splitSentences).filter((s) => !recorded.has(clipId(s, 'narrator')));
    expect(missing).toEqual([]);
  });

  it('gộp hai máy: mỗi game giữ số sao cao hơn', () => {
    const a = { ...defaultProgress, arcade: { catch: 3, cafe: 1 } };
    const b = { ...defaultProgress, arcade: { cafe: 2, hide: 3 } };
    expect(mergeProgress(a, b).arcade).toEqual({ catch: 3, cafe: 2, hide: 3 });
    expect(mergeProgress(b, a).arcade).toEqual({ catch: 3, cafe: 2, hide: 3 });
    expect(mergeProgress(defaultProgress, defaultProgress).arcade).toBeUndefined();
  });
});
