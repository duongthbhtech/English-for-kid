import { motion } from 'framer-motion';
import { useState } from 'react';
import { BigButton } from '../components/ui/BigButton';
import { avatars } from '../data/rewards';
import { LEVEL_META } from '../data/levels';
import type { AgeLevel } from '../types';

interface Props {
  initialAvatar: string;
  onStart: (avatar: string, level: AgeLevel) => void;
}

const LEVELS: AgeLevel[] = ['level1', 'level2', 'level3'];

export function WelcomeScreen({ initialAvatar, onStart }: Props) {
  const [avatar, setAvatar] = useState(initialAvatar);
  const [level, setLevel] = useState<AgeLevel | null>(null);

  return (
    <div className="min-h-dvh grid place-items-center p-4 bg-gradient-to-b from-sky-200 via-amber-50 to-amber-100">
      <div className="w-full max-w-xl flex flex-col items-center gap-6 text-center">
        <motion.h1
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-4xl sm:text-5xl font-extrabold text-slate-800 leading-tight"
        >
          Kids English <span className="text-rose-500">Adventure</span> 🌈
        </motion.h1>
        <p className="text-lg font-bold text-slate-600">Chơi và học tiếng Anh cùng bạn mới nào!</p>

        <section className="w-full rounded-3xl bg-white/80 border-4 border-white p-4">
          <h2 className="text-xl font-extrabold text-slate-700 mb-3">1. Chọn bạn đồng hành</h2>
          <div className="flex flex-wrap justify-center gap-2.5">
            {avatars.map((a) => (
              <motion.button
                key={a}
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => setAvatar(a)}
                aria-label={`Chọn ${a}`}
                className={`h-16 w-16 rounded-2xl text-4xl grid place-items-center border-b-4 transition-colors ${
                  avatar === a ? 'bg-amber-300 border-amber-500 ring-4 ring-amber-200' : 'bg-white border-slate-300'
                } active:border-b-0 active:translate-y-1`}
              >
                {a}
              </motion.button>
            ))}
          </div>
        </section>

        <section className="w-full rounded-3xl bg-white/80 border-4 border-white p-4">
          <h2 className="text-xl font-extrabold text-slate-700 mb-3">2. Bé mấy tuổi?</h2>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {LEVELS.map((lv) => (
              <motion.button
                key={lv}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setLevel(lv)}
                className={`min-h-[88px] rounded-3xl border-b-4 p-3 transition-colors ${
                  level === lv ? 'bg-sky-300 border-sky-500 ring-4 ring-sky-200' : 'bg-white border-slate-300'
                } active:border-b-0 active:translate-y-1`}
              >
                <div className="text-3xl">{LEVEL_META[lv].emoji}</div>
                <div className="text-lg font-extrabold text-slate-800">{LEVEL_META[lv].ages}</div>
                <div className="text-xs font-bold text-slate-500">{LEVEL_META[lv].label}</div>
              </motion.button>
            ))}
          </div>
        </section>

        <BigButton
          variant="primary"
          disabled={!level}
          className="text-2xl px-10"
          onClick={() => level && onStart(avatar, level)}
        >
          Bắt đầu chơi! 🚀
        </BigButton>
      </div>
    </div>
  );
}
