import { describe, expect, it } from 'vitest';
import { listeningTracks } from '../listening';
import { grade5Tracks } from '../listeningGrade5';
import { topics } from '../topics';

/** Mọi bài nghe, kể cả tầng thử thách lớp 5. */
const allTracks = [...listeningTracks, ...grade5Tracks];

const LEVELS = ['level1', 'level2', 'level3'] as const;

describe('bài nghe', () => {
  it('mỗi chủ đề có ít nhất 3 bài, phủ đủ cả 3 cấp', () => {
    for (const t of topics) {
      const mine = listeningTracks.filter((x) => x.topicId === t.id);
      expect(mine.length, `${t.titleVi} chỉ có ${mine.length} bài`).toBeGreaterThanOrEqual(3);
      for (const lv of LEVELS) {
        expect(mine.some((x) => x.level === lv), `${t.titleVi} thiếu bài cấp ${lv}`).toBe(true);
      }
    }
  });

  it('id bài không trùng, và mọi topicId đều có thật', () => {
    const ids = allTracks.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const t of allTracks) {
      if (!t.topicId) continue;
      expect(topics.some((x) => x.id === t.topicId), `${t.id}: topicId lạ`).toBe(true);
    }
  });

  it('đáp án hợp lệ, không trùng nhãn, có giải thích', () => {
    for (const t of allTracks) {
      expect(t.questions.length, `${t.id}: không có câu hỏi`).toBeGreaterThan(0);
      const qIds = t.questions.map((q) => q.id);
      expect(new Set(qIds).size, `${t.id}: trùng id câu hỏi`).toBe(qIds.length);
      for (const q of t.questions) {
        expect(q.choices.some((c) => c.id === q.answerId), `${q.id}: answerId sai`).toBe(true);
        expect(q.choices.length, `${q.id}`).toBeGreaterThanOrEqual(3);
        expect(new Set(q.choices.map((c) => c.label)).size, `${q.id}: trùng nhãn`).toBe(q.choices.length);
        expect(q.explanation.trim().length, `${q.id}: giải thích quá ngắn`).toBeGreaterThan(8);
      }
    }
  });

  it('mọi lời thoại có đủ bản tiếng Anh và bản dịch', () => {
    for (const t of allTracks) {
      expect(t.lines.length, `${t.id}`).toBeGreaterThanOrEqual(5);
      for (const l of t.lines) {
        expect(l.text.trim(), `${t.id}`).toBeTruthy();
        expect(l.textVi.trim(), `${t.id}: thiếu bản dịch`).toBeTruthy();
        expect(l.emoji.trim(), `${t.id}`).toBeTruthy();
      }
      // Hội thoại phải có ít nhất hai vai; podcast chỉ một người dẫn.
      const speakers = new Set(t.lines.map((l) => l.speaker ?? '(host)'));
      if (t.kind === 'dialogue') expect(speakers.size, `${t.id}: hội thoại chỉ một vai`).toBeGreaterThanOrEqual(2);
      else expect(speakers.size, `${t.id}: podcast nhiều vai`).toBe(1);
    }
  });

  it('bài cấp cao hơn thì dài hơn', () => {
    const avg = (lv: (typeof LEVELS)[number]) => {
      const g = listeningTracks.filter((t) => t.level === lv);
      return g.reduce((s, t) => s + t.lines.length, 0) / g.length;
    };
    expect(avg('level2')).toBeGreaterThan(avg('level1'));
    expect(avg('level3')).toBeGreaterThan(avg('level2'));
  });

  it('bài thử thách lớp 5 dài hơn hẳn bài cấp 3 thường, và không gắn hòn đảo nào', () => {
    const longest3 = Math.max(...listeningTracks.filter((t) => t.level === 'level3').map((t) => t.lines.length));
    for (const t of grade5Tracks) {
      expect(t.lines.length, `${t.id}: quá ngắn so với cấp 3 thường`).toBeGreaterThanOrEqual(longest3);
      expect(t.questions.length, `${t.id}: cần ít nhất 4 câu hỏi`).toBeGreaterThanOrEqual(4);
      expect(t.topicId, `${t.id}: không nên gắn topicId`).toBeUndefined();
    }
  });
});
