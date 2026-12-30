import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { topics as builtInTopics } from '../data/topics';
import { buildBundle, fetchBundle, type ContentBundle } from '../utils/backup';
import { keepIfSame, onSynced } from '../utils/syncEvent';
import type { Exam, SkillLevel, Topic, VocabItem } from '../types';

const CUSTOM_KEY = 'kea.customTopics.v1';
const HIDDEN_KEY = 'kea.hiddenTopics.v1';
const URL_KEY = 'kea.contentUrl.v1';
const AUTOSYNC_KEY = 'kea.contentAutoSync.v1';
const SYNCED_AT_KEY = 'kea.contentSyncedAt.v1';
const EXAMS_KEY = 'kea.privateExams.v1';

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
  const [contentUrl, setContentUrlState] = useState<string>(() => localStorage.getItem(URL_KEY) ?? '');
  const [autoSync, setAutoSyncState] = useState<boolean>(() => localStorage.getItem(AUTOSYNC_KEY) === '1');
  const [syncedAt, setSyncedAt] = useState<string>(() => localStorage.getItem(SYNCED_AT_KEY) ?? '');
  /**
   * Đề do bố mẹ tự nhập. CỐ Ý chỉ lưu trong localStorage, không nằm trong mã nguồn,
   * nên đề thi thật đã mua/được phát sẽ không bao giờ bị đẩy lên GitHub.
   */
  const [privateExams, setPrivateExams] = useState<Exam[]>(() => loadJson<Exam[]>(EXAMS_KEY, []));
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'ok' | 'error'>('idle');
  const [syncError, setSyncError] = useState('');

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

  useEffect(() => {
    try {
      localStorage.setItem(EXAMS_KEY, JSON.stringify(privateExams));
    } catch {
      /* hết dung lượng hoặc chế độ riêng tư */
    }
  }, [privateExams]);

  useEffect(
    () =>
      onSynced(() => {
        setCustomTopics((prev) => keepIfSame(prev, loadJson<Topic[]>(CUSTOM_KEY, prev)));
        setHiddenIds((prev) => keepIfSame(prev, loadJson<string[]>(HIDDEN_KEY, prev)));
        setPrivateExams((prev) => keepIfSame(prev, loadJson<Exam[]>(EXAMS_KEY, prev)));
      }),
    [],
  );

  const applyContent = useCallback((c: ContentBundle, stamp: string) => {
    setCustomTopics(c.customTopics);
    setHiddenIds(c.hiddenIds);
    setSyncedAt(stamp);
    localStorage.setItem(SYNCED_AT_KEY, stamp);
  }, []);

  /** Pull the published content pack. Content is React state, so no page reload is needed. */
  const syncFromUrl = useCallback(
    async (url?: string): Promise<string | null> => {
      const target = (url ?? contentUrl).trim();
      if (!target) return 'Chưa có URL nội dung.';
      setSyncState('syncing');
      setSyncError('');
      const res = await fetchBundle(target);
      if ('error' in res) {
        setSyncState('error');
        setSyncError(res.error);
        return res.error;
      }
      applyContent(res.bundle.content, res.bundle.exportedAt);
      setSyncState('ok');
      return null;
    },
    [contentUrl, applyContent],
  );

  const setContentUrl = useCallback((url: string) => {
    setContentUrlState(url);
    localStorage.setItem(URL_KEY, url);
  }, []);

  const setAutoSync = useCallback((on: boolean) => {
    setAutoSyncState(on);
    localStorage.setItem(AUTOSYNC_KEY, on ? '1' : '0');
  }, []);

  // One quiet pull on boot when the family has published a content pack.
  const bootedRef = useRef(false);
  useEffect(() => {
    if (bootedRef.current || !autoSync || !contentUrl) return;
    bootedRef.current = true;
    void syncFromUrl(contentUrl);
  }, [autoSync, contentUrl, syncFromUrl]);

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
    setSyncedAt('');
    localStorage.removeItem(SYNCED_AT_KEY);
  }, []);

  const exportBundleJson = useCallback(
    (includeProfiles: boolean) => JSON.stringify(buildBundle(includeProfiles), null, 2),
    [],
  );

  const getTopic = useCallback((id: string) => allTopics.find((t) => t.id === id), [allTopics]);

  /** Nhập một đề từ JSON. Trả về chuỗi lỗi, hoặc null nếu thành công. */
  const importExam = useCallback((raw: string): string | null => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return 'Không đọc được JSON — kiểm tra lại dấu ngoặc và dấu phẩy.';
    }
    const list = (Array.isArray(parsed) ? parsed : [parsed]) as Exam[];
    for (const e of list) {
      if (!e?.id || !e?.title) return 'Mỗi đề cần có "id" và "title".';
      if (!Array.isArray(e.sections) || !e.sections.length) return `Đề "${e.title}" chưa có phần nào.`;
      for (const sec of e.sections) {
        if (!Array.isArray(sec.questions) || !sec.questions.length)
          return `Phần "${sec.title ?? sec.id}" chưa có câu hỏi.`;
        for (const q of sec.questions) {
          if (!q.id) return 'Có câu hỏi thiếu "id".';
          const freeText = q.kind === 'fillBlank' || q.kind === 'rewrite' || q.kind === 'paragraph';
          if (!freeText && !q.choices?.some((c) => c.id === q.answerId))
            return `Câu "${q.id}": "answerId" không khớp với lựa chọn nào.`;
          if (q.kind === 'fillBlank' && !q.acceptedAnswers?.length)
            return `Câu "${q.id}": dạng điền từ cần "acceptedAnswers".`;
        }
      }
    }
    setPrivateExams((prev) => {
      const byId = new Map(prev.map((e) => [e.id, e]));
      for (const e of list) byId.set(e.id, { ...e, source: e.source ?? 'Đề tự nhập (chỉ lưu trên máy này)' });
      return [...byId.values()];
    });
    return null;
  }, []);

  const deleteExam = useCallback(
    (id: string) => setPrivateExams((prev) => prev.filter((e) => e.id !== id)),
    [],
  );

  const vocabCountByLevel = useCallback(
    (topic: Topic): Record<SkillLevel, number> => ({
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
    privateExams,
    importExam,
    deleteExam,
    exportBundleJson,
    applyContent,
    contentUrl,
    setContentUrl,
    autoSync,
    setAutoSync,
    syncFromUrl,
    syncState,
    syncError,
    syncedAt,
    vocabCountByLevel,
    isBuiltIn: (id: string) => builtInTopics.some((t) => t.id === id),
  };
}
