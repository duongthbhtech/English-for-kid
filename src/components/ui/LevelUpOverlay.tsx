import { motion } from 'framer-motion';
import { BigButton } from './BigButton';
import { LEVEL_META } from '../../data/levels';
import type { SkillLevel } from '../../types';

interface Props {
  level: SkillLevel;
  onStay: () => void;
  onSwitch: () => void;
}

export function LevelUpOverlay({ level, onStay, onSwitch }: Props) {
  const meta = LEVEL_META[level];
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/60 p-4">
      <motion.div
        initial={{ scale: 0.7, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="w-full max-w-sm rounded-[2rem] bg-white border-b-8 border-violet-400 p-6 text-center"
      >
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, -6, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-7xl"
        >
          {meta.emoji}
        </motion.div>
        <p className="mt-2 text-sm font-extrabold uppercase tracking-wide text-violet-500">Mở khoá cấp mới!</p>
        <h2 className="text-3xl font-extrabold text-slate-800">Cấp {meta.label}</h2>
        <p className="mt-2 text-base font-bold text-slate-500">{meta.blurb}</p>
        <p className="mt-1 text-sm font-bold text-slate-400">{meta.vocabNote}</p>

        <div className="mt-5 flex flex-col gap-2.5">
          <BigButton variant="primary" onClick={onSwitch}>
            Thử cấp mới ngay! 🚀
          </BigButton>
          <BigButton variant="ghost" onClick={onStay}>
            Chơi tiếp cấp này
          </BigButton>
        </div>
      </motion.div>
    </div>
  );
}
