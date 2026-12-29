import { Picture } from '../components/ui/Picture';
import { motion } from 'framer-motion';
import { Check, Lock } from 'lucide-react';
import { GAME_META, LEVEL_META } from '../data/levels';
import { lessonsFor, newWordsOf } from '../data/lessons';
import { isLessonDone, isLessonUnlocked, lessonStepsDone } from '../hooks/useProgress';
import type { GameId, Lesson, Topic, UserProgress } from '../types';

interface Props {
  topic: Topic;
  progress: UserProgress;
  onPlay: (lesson: Lesson, step: GameId) => void;
}

/** Lộ trình bài học của một chủ đề: các bài nối tiếp, mở dần. */
export function LessonPath({ topic, progress, onPlay }: Props) {
  const lessons = lessonsFor(topic.id);
  if (!lessons.length) return null;

  const doneCount = lessons.filter((l) => isLessonDone(progress, l)).length;
  // Bài đang học = bài mở gần nhất chưa xong, để mặc định bung ra.
  const current = lessons.find((l) => isLessonUnlocked(progress, l, lessons) && !isLessonDone(progress, l));

  return (
    <section className="mb-7">
      <div className="flex items-center gap-2 mb-2 px-1">
        <span className="text-2xl">📘</span>
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-extrabold text-slate-700">Lộ trình bài học</h2>
          <p className="text-xs font-bold text-slate-400">
            {lessons.length} bài, khó dần — mỗi bài vài từ mới rồi ôn lại từ đã học
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-lime-100 border-2 border-lime-300 px-2.5 py-1 text-sm font-extrabold text-lime-800">
          {doneCount}/{lessons.length}
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        {lessons.map((lesson) => {
          const unlocked = isLessonUnlocked(progress, lesson, lessons);
          const done = isLessonDone(progress, lesson);
          const steps = lessonStepsDone(progress, lesson.id);
          const words = newWordsOf(topic, lesson);
          const open = unlocked && !done && lesson.id === current?.id;

          return (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-3xl border-b-4 p-3.5 ${
                !unlocked
                  ? 'bg-slate-100 border-slate-200 opacity-75'
                  : done
                    ? 'bg-lime-50 border-lime-400'
                    : 'bg-white border-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`shrink-0 grid place-items-center h-11 w-11 rounded-2xl text-lg font-extrabold ${
                    done ? 'bg-lime-400 text-white' : unlocked ? 'bg-amber-300 text-amber-950' : 'bg-slate-300 text-white'
                  }`}
                >
                  {done ? <Check size={22} strokeWidth={3.2} /> : !unlocked ? <Lock size={18} /> : lesson.index}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-base font-extrabold text-slate-800 leading-tight">
                    Bài {lesson.index}. {lesson.emoji} {lesson.title}
                    {lesson.isBoss && (
                      <span className="ml-1.5 rounded-full bg-rose-100 border-2 border-rose-300 px-2 py-0.5 text-[10px] font-extrabold text-rose-700 align-middle">
                        🎤 CÓ LUYỆN NÓI
                      </span>
                    )}
                  </p>
                  <p className="text-xs font-bold text-slate-500">
                    {LEVEL_META[lesson.level].emoji} Cấp {LEVEL_META[lesson.level].label} ·{' '}
                    {words.length} từ mới · {steps.length}/{lesson.steps.length} bước
                  </p>
                </div>
              </div>

              {/* Từ mới của bài — xem được cả khi chưa mở, để bé biết sắp học gì */}
              <div className="mt-2 flex flex-wrap gap-1.5">
                {words.map((w) => (
                  <span
                    key={w.id}
                    className="rounded-full bg-white border-2 border-slate-200 px-2 py-0.5 text-xs font-extrabold text-slate-600"
                  >
                    <Picture emoji={w.emoji} /> {w.word}
                  </span>
                ))}
              </div>

              {!unlocked ? (
                <p className="mt-2 text-xs font-extrabold text-slate-500">
                  🔒 Xong bài {lesson.index - 1} là mở bài này
                </p>
              ) : (
                (open || done) && (
                  <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                    {lesson.steps.map((step, i) => {
                      const meta = GAME_META[step];
                      const stepDone = steps.includes(step);
                      const stepOpen = i === 0 || steps.includes(lesson.steps[i - 1]);
                      return (
                        <button
                          key={step}
                          type="button"
                          disabled={!stepOpen}
                          onClick={() => onPlay(lesson, step)}
                          className={`min-h-[72px] rounded-2xl border-b-4 p-2 text-left ${
                            !stepOpen
                              ? 'bg-slate-100 border-slate-200 opacity-70'
                              : stepDone
                                ? 'bg-lime-100 border-lime-400 active:border-b-0 active:translate-y-1'
                                : step === 'speak'
                                  ? 'bg-rose-50 border-rose-300 active:border-b-0 active:translate-y-1'
                                  : 'bg-sky-50 border-sky-300 active:border-b-0 active:translate-y-1'
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            <span className="text-xl">{meta.emoji}</span>
                            <span className="text-[10px] font-extrabold uppercase tracking-wide text-violet-500">
                              Bước {i + 1}
                            </span>
                            {stepDone && <Check size={14} className="text-lime-600" />}
                            {!stepOpen && <Lock size={12} className="text-slate-400" />}
                          </span>
                          <span className="block text-xs font-extrabold text-slate-700 leading-tight mt-0.5">
                            {meta.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )
              )}

              {unlocked && !done && !open && (
                <p className="mt-2 text-xs font-bold text-slate-400">
                  Bài này đã mở — xong bài đang học rồi quay lại nhé.
                </p>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
