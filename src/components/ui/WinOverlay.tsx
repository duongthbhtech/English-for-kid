import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { BigButton } from './BigButton';

interface Props {
  stars: number;
  isLastGame: boolean;
  onNext: () => void;
  onReplay: () => void;
}

export function WinOverlay({ stars, isLastGame, onNext, onReplay }: Props) {
  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-slate-900/50 p-4">
      <motion.div
        initial={{ scale: 0.7, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="w-full max-w-sm rounded-[2rem] bg-white border-b-8 border-amber-300 p-6 text-center"
      >
        <motion.div
          animate={{ rotate: [0, -8, 8, 0], scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="text-7xl"
        >
          {isLastGame ? '🏆' : '🎉'}
        </motion.div>
        <h2 className="mt-2 text-3xl font-extrabold text-slate-800">
          {isLastGame ? 'Hoàn thành hòn đảo!' : 'Giỏi quá bé ơi!'}
        </h2>
        <div className="mt-3 flex justify-center gap-1">
          {Array.from({ length: Math.min(5, stars) }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ scale: 0, rotate: -60 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.15 * i, type: 'spring' }}
            >
              <Star size={34} className="fill-amber-400 text-amber-500" />
            </motion.span>
          ))}
        </div>
        <p className="mt-2 text-lg font-bold text-slate-500">Bé nhận được {stars} ngôi sao ⭐</p>

        <div className="mt-5 flex flex-col gap-2.5">
          <BigButton variant="primary" onClick={onNext}>
            {isLastGame ? 'Về bản đồ 🗺️' : 'Chơi tiếp ➡️'}
          </BigButton>
          <BigButton variant="ghost" onClick={onReplay}>
            Chơi lại 🔁
          </BigButton>
        </div>
      </motion.div>
    </div>
  );
}
