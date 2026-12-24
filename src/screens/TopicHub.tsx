import { motion } from 'framer-motion';
import { ArrowLeft, Check, Lock } from 'lucide-react';
import { GAME_META, LEVEL_STAGES, gamesForLevel } from '../data/levels';
import { gamesDoneAt } from '../hooks/useProgress';
import { hasLessons } from '../data/lessons';
import { LessonPath } from './LessonPath';
import type { GameId, Lesson, Topic, UserProgress } from '../types';

interface Props {
  topic: Topic;
  progress: UserProgress;
  onPlay: (gameId: GameId) => void;
  onPlayLesson: (lesson: Lesson, step: GameId) => void;
  onBack: () => void;
}

export function TopicHub({ topic, progress, onPlay, onPlayLesson, onBack }: Props) {
  const stages = LEVEL_STAGES[progress.level];
  const done = gamesDoneAt(progress, progress.level, topic.id);
  const totalGames = gamesForLevel(progress.level).length;
  const hasRoleplay = (topic.roleplay[progress.level]?.length ?? 0) > 0;

  return (
    <div className="mx-auto max-w-2xl px-3 py-5">
      <div className="flex items-center gap-3 mb-5">
        <button
          type="button"
          aria-label="Về bản đồ"
          onClick={onBack}
          className="h-12 w-12 shrink-0 grid place-items-center rounded-2xl bg-white border-b-4 border-slate-300 text-slate-600 active:border-b-0 active:translate-y-1"
        >
          <ArrowLeft size={26} strokeWidth={2.8} />
        </button>
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 truncate">
            {topic.emoji} {topic.title}
          </h1>
          <p className="text-sm font-bold text-slate-500">
            {topic.titleVi} · đã xong {done.length}/{totalGames} trò chơi
          </p>
        </div>
      </div>

      {hasLessons(topic.id) && <LessonPath topic={topic} progress={progress} onPlay={onPlayLesson} />}

      {hasLessons(topic.id) && (
        <div className="mb-2 px-1">
          <h2 className="text-lg font-extrabold text-slate-700">🎲 Chơi tự do</h2>
          <p className="text-xs font-bold text-slate-400">
            Bốc ngẫu nhiên từ cả kho từ của cấp {progress.level.slice(-1)} — chơi lúc nào cũng được
          </p>
        </div>
      )}

      <div className="flex flex-col gap-5">
        {stages.map((stage, stageIdx) => {
          // A stage opens once at least one game from the previous stage is finished.
          const prev = stageIdx === 0 ? null : stages[stageIdx - 1];
          const unlocked = !prev || prev.games.some((g) => done.includes(g));
          const stageDone = stage.games.filter((g) => done.includes(g)).length;

          return (
            <section key={stage.key}>
              <div className="flex items-center gap-2 mb-2 px-1">
                <span className="text-2xl">{stage.emoji}</span>
                <div className="flex-1 min-w-0">
                  <h2 className="text-lg font-extrabold text-slate-700">
                    Chặng {stageIdx + 1}: {stage.title}
                  </h2>
                  <p className="text-xs font-bold text-slate-400">{stage.subtitle}</p>
                </div>
                <span className="text-sm font-extrabold text-slate-400 shrink-0">
                  {stageDone}/{stage.games.length}
                </span>
              </div>

              {!unlocked ? (
                <div className="rounded-3xl border-4 border-dashed border-slate-300 bg-white/50 p-5 text-center">
                  <Lock size={28} className="mx-auto text-slate-400" />
                  <p className="mt-1.5 text-sm font-extrabold text-slate-500">
                    Xong 1 trò ở chặng {stageIdx} là mở khoá nhé!
                  </p>
                </div>
              ) : (
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {stage.games.map((gameId, i) => {
                    const meta = GAME_META[gameId];
                    const isDone = done.includes(gameId);
                    const noContent = gameId === 'speak' && !hasRoleplay;
                    return (
                      <motion.button
                        key={gameId}
                        type="button"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                        whileTap={noContent ? undefined : { scale: 0.97 }}
                        disabled={noContent}
                        // Nhãn phân biệt với nút cùng tên trong lộ trình bài học.
                        aria-label={`${meta.title} — chơi tự do`}
                        onClick={() => onPlay(gameId)}
                        className={`flex items-center gap-3 text-left rounded-3xl border-b-4 p-3.5 min-h-[86px] ${
                          noContent
                            ? 'bg-slate-100 border-slate-200 opacity-60'
                            : isDone
                              ? 'bg-lime-100 border-lime-400 active:border-b-0 active:translate-y-1'
                              : 'bg-white border-slate-300 active:border-b-0 active:translate-y-1'
                        }`}
                      >
                        <span className="text-4xl shrink-0">{meta.emoji}</span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-base font-extrabold text-slate-800 leading-tight">
                            {meta.title}
                          </span>
                          <span className="block text-xs font-bold text-slate-500">
                            {noContent ? 'Chủ đề này chưa có hội thoại' : meta.subtitle}
                          </span>
                          <span className="block text-xs font-extrabold text-amber-600 mt-0.5">⭐ {meta.stars} sao</span>
                        </span>
                        <span className="shrink-0">
                          {noContent ? (
                            <Lock size={22} className="text-slate-400" />
                          ) : isDone ? (
                            <span className="h-9 w-9 grid place-items-center rounded-full bg-lime-400 text-white">
                              <Check size={22} strokeWidth={3.2} />
                            </span>
                          ) : (
                            <span className="text-xl">▶️</span>
                          )}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
