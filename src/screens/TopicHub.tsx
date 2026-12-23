import { motion } from 'framer-motion';
import { ArrowLeft, Check, Lock } from 'lucide-react';
import { GAME_META, LEVEL_GAMES } from '../data/levels';
import type { GameId, Topic, UserProgress } from '../types';

interface Props {
  topic: Topic;
  progress: UserProgress;
  onPlay: (gameId: GameId) => void;
  onBack: () => void;
}

export function TopicHub({ topic, progress, onPlay, onBack }: Props) {
  const games = LEVEL_GAMES[progress.level];
  const done = progress.completedGames[topic.id] ?? [];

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
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800">
            {topic.emoji} {topic.title}
          </h1>
          <p className="text-sm font-bold text-slate-500">{topic.titleVi} · khoảng 5 phút</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {games.map((gameId, i) => {
          const meta = GAME_META[gameId];
          const isDone = done.includes(gameId);
          // Each step unlocks after the previous one is finished (replay is always allowed).
          const unlocked = i === 0 || done.includes(games[i - 1]);
          return (
            <motion.button
              key={gameId}
              type="button"
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              whileTap={unlocked ? { scale: 0.98 } : undefined}
              disabled={!unlocked}
              onClick={() => onPlay(gameId)}
              className={`flex items-center gap-4 text-left rounded-3xl border-b-4 p-4 min-h-[88px] transition-colors ${
                !unlocked
                  ? 'bg-slate-100 border-slate-200 opacity-70'
                  : isDone
                    ? 'bg-lime-100 border-lime-400 active:border-b-0 active:translate-y-1'
                    : 'bg-white border-slate-300 active:border-b-0 active:translate-y-1'
              }`}
            >
              <span className="text-5xl shrink-0">{meta.emoji}</span>
              <span className="flex-1 min-w-0">
                <span className="block text-xs font-extrabold uppercase tracking-wide text-violet-500">
                  Bước {i + 1}
                </span>
                <span className="block text-xl font-extrabold text-slate-800">{meta.title}</span>
                <span className="block text-sm font-bold text-slate-500">{meta.subtitle}</span>
              </span>
              <span className="shrink-0">
                {!unlocked ? (
                  <Lock size={26} className="text-slate-400" />
                ) : isDone ? (
                  <span className="h-10 w-10 grid place-items-center rounded-full bg-lime-400 text-white">
                    <Check size={24} strokeWidth={3.2} />
                  </span>
                ) : (
                  <span className="text-2xl">▶️</span>
                )}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
