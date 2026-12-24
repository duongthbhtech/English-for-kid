import { lessonsFor } from '../../data/lessons';
import { LEVEL_META } from '../../data/levels';
import { isLessonDone, lessonStepsDone } from '../../hooks/useProgress';
import type { SkillLevel, Topic, UserProgress } from '../../types';

const LEVELS: SkillLevel[] = ['level1', 'level2', 'level3'];

/**
 * Báo cáo tiến độ lộ trình bài học cho bố mẹ: xong tới đâu, và quan trọng hơn,
 * bé có thật sự luyện NÓI chưa — bước đó dễ bị bỏ qua nhất vì cần mic.
 */
export function LessonProgressReport({
  progress,
  topics,
}: {
  progress: UserProgress;
  topics: Topic[];
}) {
  const rows = topics.map((topic) => {
    const lessons = lessonsFor(topic.id);
    const done = lessons.filter((l) => isLessonDone(progress, l)).length;
    const bosses = lessons.filter((l) => l.isBoss);
    const speakDone = bosses.filter((l) => lessonStepsDone(progress, l.id).includes('speak')).length;
    const byLevel = LEVELS.map((lv) => {
      const ls = lessons.filter((l) => l.level === lv);
      return { level: lv, done: ls.filter((l) => isLessonDone(progress, l)).length, total: ls.length };
    });
    return { topic, lessons, done, speakDone, speakTotal: bosses.length, byLevel };
  });

  const totalLessons = rows.reduce((s, r) => s + r.lessons.length, 0);
  const totalDone = rows.reduce((s, r) => s + r.done, 0);
  const totalSpeak = rows.reduce((s, r) => s + r.speakDone, 0);
  const totalSpeakAll = rows.reduce((s, r) => s + r.speakTotal, 0);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-3">
        <span className="rounded-full bg-lime-100 border-2 border-lime-300 px-3 py-1 text-sm font-extrabold text-lime-800">
          Bài học: {totalDone}/{totalLessons}
        </span>
        <span
          className={`rounded-full border-2 px-3 py-1 text-sm font-extrabold ${
            totalSpeak === 0
              ? 'bg-rose-100 border-rose-300 text-rose-700'
              : 'bg-sky-100 border-sky-300 text-sky-800'
          }`}
        >
          🎤 Luyện nói: {totalSpeak}/{totalSpeakAll}
        </span>
      </div>

      {totalSpeak === 0 && totalDone > 0 && (
        <p className="mb-3 rounded-2xl bg-amber-50 border-2 border-amber-200 px-3 py-2 text-xs font-bold text-amber-800">
          Bé chưa làm bước luyện nói nào. Bước này nằm ở bài 3, 6 và 10 của mỗi chủ đề, cần micro —
          hãy mở app bằng Chrome và cho bé thử một lượt.
        </p>
      )}

      <div className="flex flex-col gap-2">
        {rows.map(({ topic, lessons, done, speakDone, speakTotal, byLevel }) => {
          const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
          return (
            <div key={topic.id} className="rounded-2xl border-2 border-slate-200 bg-white p-2.5">
              <div className="flex items-center gap-2">
                <span className="text-2xl shrink-0">{topic.emoji}</span>
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-extrabold text-slate-800 truncate">
                    {topic.titleVi}
                  </span>
                  <span className="block text-xs font-bold text-slate-400">
                    {byLevel
                      .map((b) => `${LEVEL_META[b.level].emoji}${b.done}/${b.total}`)
                      .join('  ')}
                    {speakTotal > 0 && ` · 🎤 ${speakDone}/${speakTotal}`}
                  </span>
                </span>
                <span className="shrink-0 text-sm font-extrabold text-slate-500">{done}/{lessons.length}</span>
              </div>
              <div className="mt-1.5 h-2.5 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-lime-400 to-emerald-500 transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
