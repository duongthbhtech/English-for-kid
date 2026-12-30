import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { LEVEL_META, gamesForLevel } from '../data/levels';
import { gamesDoneAt } from '../hooks/useProgress';
import type { Topic } from '../types';
import type { UserProgress } from '../types';

interface Props {
  progress: UserProgress;
  topics: Topic[];
  onOpenTopic: (topicId: string) => void;
  onOpenExam: () => void;
  onOpenListening: () => void;
  onOpenColoring: () => void;
  onOpenArcade: () => void;
  onOpenFootball: () => void;
  /** Máy không có giọng tiếng Anh nào — xem ghi chú trong useSpeech. */
  englishVoiceMissing?: boolean;
}

export function HomeMap({
  progress,
  topics,
  onOpenTopic,
  onOpenExam,
  onOpenListening,
  onOpenColoring,
  onOpenArcade,
  onOpenFootball,
  englishVoiceMissing,
}: Props) {
  const levelGames = gamesForLevel(progress.level);
  const totalGames = levelGames.length;

  return (
    <div className="mx-auto max-w-4xl px-3 py-5">
      <div className="text-center mb-5">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800">Chọn hòn đảo nào! 🗺️</h1>
        <p className="text-base font-bold text-slate-500 mt-1">
          {LEVEL_META[progress.level].emoji} Cấp {LEVEL_META[progress.level].label}
        </p>
        <p className="text-sm font-bold text-slate-400">{LEVEL_META[progress.level].blurb}</p>
      </div>

      {englishVoiceMissing && (
        <div className="mb-4 rounded-3xl bg-amber-50 border-4 border-amber-300 p-4 text-left">
          <p className="text-base font-extrabold text-amber-800">⚠️ Máy chưa có giọng đọc tiếng Anh</p>
          <p className="mt-1 text-sm font-bold text-amber-700 leading-snug">
            Nút 🔊 vẫn bấm được, nhưng máy sẽ đọc tiếng Anh bằng giọng tiếng Việt — bé dễ học sai phát
            âm. Người lớn cài thêm giọng tiếng Anh giúp bé nhé:{' '}
            <span className="whitespace-nowrap">iPhone/iPad: Cài đặt → Trợ năng → Nội dung đã nói → Giọng nói → English (US).</span>{' '}
            Android: Cài đặt → Ngôn ngữ → Đầu ra chuyển văn bản thành lời nói.
          </p>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2 mb-5">
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={onOpenFootball}
          className="flex items-center gap-3 rounded-3xl bg-gradient-to-br from-emerald-600 to-green-800 border-b-[6px] border-black/20 p-4 text-left active:border-b-0 active:translate-y-1.5 sm:col-span-2"
        >
          <span className="text-5xl shrink-0">⚽</span>
          <span className="min-w-0">
            <span className="block text-xl font-extrabold text-white">Câu lạc bộ bóng đá</span>
            <span className="block text-sm font-bold text-white">Chọn đội, mua cầu thủ, đá giải G-Ngoại hạng Anh</span>
          </span>
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={onOpenArcade}
          className="flex items-center gap-3 rounded-3xl bg-gradient-to-br from-fuchsia-500 to-pink-600 border-b-[6px] border-black/20 p-4 text-left active:border-b-0 active:translate-y-1.5"
        >
          <span className="text-5xl shrink-0">🎡</span>
          <span className="min-w-0">
            <span className="block text-xl font-extrabold text-white">Khu trò chơi</span>
            <span className="block text-sm font-bold text-white">Hứng đồ, quán ăn, trốn tìm…</span>
          </span>
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={onOpenListening}
          className="flex items-center gap-3 rounded-3xl bg-gradient-to-br from-indigo-300 to-violet-500 border-b-[6px] border-black/20 p-4 text-left active:border-b-0 active:translate-y-1.5"
        >
          <span className="text-5xl shrink-0">🎧</span>
          <span className="min-w-0">
            <span className="block text-xl font-extrabold text-white">Nghe &amp; Hiểu</span>
            <span className="block text-sm font-bold text-white/90">Hội thoại &amp; podcast ngắn</span>
          </span>
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={onOpenExam}
          className="flex items-center gap-3 rounded-3xl bg-gradient-to-br from-orange-300 to-rose-500 border-b-[6px] border-black/20 p-4 text-left active:border-b-0 active:translate-y-1.5"
        >
          <span className="text-5xl shrink-0">📝</span>
          <span className="min-w-0">
            <span className="block text-xl font-extrabold text-white">Làm đề</span>
            <span className="block text-sm font-bold text-white/90">Chấm điểm &amp; giải thích</span>
          </span>
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={onOpenColoring}
          className="flex items-center gap-3 rounded-3xl bg-gradient-to-br from-teal-500 to-emerald-600 border-b-[6px] border-black/20 p-4 text-left active:border-b-0 active:translate-y-1.5"
        >
          <span className="text-5xl shrink-0">🎨</span>
          <span className="min-w-0">
            <span className="block text-xl font-extrabold text-white">Tô màu</span>
            <span className="block text-sm font-bold text-white">Vừa tô vừa học tên màu tiếng Anh</span>
          </span>
        </motion.button>
      </div>

      <h2 className="mb-2 px-1 text-base font-extrabold text-slate-500">Các hòn đảo chủ đề</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {topics.map((topic, i) => {
          const done = gamesDoneAt(progress, progress.level, topic.id);
          const doneInLevel = levelGames.filter((g) => done.includes(g)).length;
          const finished = doneInLevel >= totalGames;
          return (
            <motion.button
              key={topic.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenTopic(topic.id)}
              className={`relative overflow-hidden text-left rounded-[2rem] border-b-[6px] border-black/20 bg-gradient-to-br ${topic.color} p-5 min-h-[150px] active:border-b-0 active:translate-y-1.5`}
            >
              <span className="absolute -right-4 -bottom-6 text-[7rem] opacity-25 select-none">{topic.emoji}</span>
              <div className="relative">
                <div className="text-5xl mb-1">{topic.emoji}</div>
                <h2 className="text-2xl font-extrabold text-white drop-shadow-sm">{topic.title}</h2>
                <p className="text-base font-bold text-white/90">{topic.titleVi}</p>
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-sm font-extrabold text-slate-700">
                  <Star size={16} className="fill-amber-400 text-amber-500" />
                  {doneInLevel}/{totalGames} trò chơi
                  {finished && <span className="ml-1">🏅</span>}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
