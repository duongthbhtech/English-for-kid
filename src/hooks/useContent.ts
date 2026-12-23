import { useCallback, useEffect, useMemo, useState } from 'react';
import { topics as builtInTopics } from '../data/topics';
import type { AgeLevel, Topic, VocabItem } from '../types';

const CUSTOM_KEY = 'kea.customTopics.v1';
const HIDDEN_KEY = 'kea.hiddenTopics.v1';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const TOPIC_COLORS = [
  'from-emerald-300 to-green-500',
  'from-pink-300 to-rose-500',
  'from-sky-300 to-indigo-500',
  'from-amber-300 to-orange-500',
  'from-violet-300 to-purple-500',
  'from-cyan-300 to-teal-500',
  'from-red-300 to-rose-600',
  'from-lime-300 to-emerald-600',
];

export function emptyTopic(index: number): Topic {
  return {
    id: `custom-${Date.now().toString(36)}`,
    title: 'New Topic',
    titleVi: 'Chủ đề mới',
    emoji: '✨',
    color: TOPIC_COLORS[index % TOPIC_COLORS.length],
    vocab: [],
    roleplay: { level1: [], level2: [], level3: [] },
  };
}

export function emptyVocab(): VocabItem {
  return {
    id: `v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    word: '',
    meaningVi: '',
    emoji: '🔤',
    sentence: '',
    levels: ['level1', 'level2', 'level3'],
  };
}

/**
 * Topics = built-in seed data + admin-authored topics, minus anything the admin hid.
 * Built-in topics are never mutated on disk; an edited copy shadows the original by id.
 */
export function useContent() {
  const [customTopics, setCustomTopics] = useState<Topic[]>(() => loadJson<Topic[]>(CUSTOM_KEY, []));
  const [hiddenIds, setHiddenIds] = useState<string[]>(() => loadJson<string[]>(HIDDEN_KEY, []));

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(customTopics));
    } catch {
      /* quota or private mode */
    }
  }, [customTopics]);

  useEffect(() => {
    localStorage.setItem(HIDDEN_KEY, JSON.stringify(hiddenIds));
  }, [hiddenIds]);

  const allTopics = useMemo<Topic[]>(() => {
    const overridden = builtInTopics.map((t) => customTopics.find((c) => c.id === t.id) ?? t);
    const brandNew = customTopics.filter((c) => !builtInTopics.some((t) => t.id === c.id));
    return [...overridden, ...brandNew];
  }, [customTopics]);

  const visibleTopics = useMemo(
    () => allTopics.filter((t) => !hiddenIds.includes(t.id) && t.vocab.length >= 4),
    [allTopics, hiddenIds],
  );

  const saveTopic = useCallback((topic: Topic) => {
    setCustomTopics((prev) => {
      const idx = prev.findIndex((t) => t.id === topic.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = topic;
        return next;
      }
      return [...prev, topic];
    });
  }, []);

  const deleteTopic = useCallback((id: string) => {
    const isBuiltIn = builtInTopics.some((t) => t.id === id);
    setCustomTopics((prev) => prev.filter((t) => t.id !== id));
    // A built-in topic can only be hidden, never removed from the bundled data.
    if (isBuiltIn) setHiddenIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const toggleHidden = useCallback((id: string) => {
    setHiddenIds((prev) => (prev.includes(id) ? prev.filter((h) => h !== id) : [...prev, id]));
  }, []);

  const resetToBuiltIn = useCallback(() => {
    setCustomTopics([]);
    setHiddenIds([]);
  }, []);

  const exportJson = useCallback(
    () => JSON.stringify({ customTopics, hiddenIds }, null, 2),
    [customTopics, hiddenIds],
  );

  const importJson = useCallback((raw: string): string | null => {
    try {
      const parsed = JSON.parse(raw) as { customTopics?: Topic[]; hiddenIds?: string[] };
      if (!Array.isArray(parsed.customTopics)) return 'File không đúng định dạng.';
      setCustomTopics(parsed.customTopics);
      setHiddenIds(Array.isArray(parsed.hiddenIds) ? parsed.hiddenIds : []);
      return null;
    } catch {
      return 'Không đọc được JSON.';
    }
  }, []);

  const getTopic = useCallback((id: string) => allTopics.find((t) => t.id === id), [allTopics]);

  const vocabCountByLevel = useCallback(
    (topic: Topic): Record<AgeLevel, number> => ({
      level1: topic.vocab.filter((v) => v.levels.includes('level1')).length,
      level2: topic.vocab.filter((v) => v.levels.includes('level2')).length,
      level3: topic.vocab.filter((v) => v.levels.includes('level3')).length,
    }),
    [],
  );

  return {
    allTopics,
    visibleTopics,
    hiddenIds,
    getTopic,
    saveTopic,
    deleteTopic,
    toggleHidden,
    resetToBuiltIn,
    exportJson,
    importJson,
    vocabCountByLevel,
    isBuiltIn: (id: string) => builtInTopics.some((t) => t.id === id),
  };
}
