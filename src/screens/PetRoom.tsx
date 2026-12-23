import { motion } from 'framer-motion';
import { ArrowLeft, Lock } from 'lucide-react';
import { useState } from 'react';
import { StarBadge } from '../components/ui/StarBadge';
import { accessories, pets, stickers } from '../data/rewards';
import type { UserProgress } from '../types';

interface Props {
  progress: UserProgress;
  onBack: () => void;
  onBuy: (cost: number, kind: 'sticker' | 'accessory', id: string) => boolean;
  onRename: (name: string) => void;
}

export function PetRoom({ progress, onBack, onBuy, onRename }: Props) {
  const [petIndex, setPetIndex] = useState(0);
  const [toast, setToast] = useState('');

  const worn = accessories.filter((a) => progress.petAccessories.includes(a.id));
  const hat = worn.find((a) => a.slot === 'hat');
  const face = worn.find((a) => a.slot === 'face');
  const foods = worn.filter((a) => a.slot === 'food');

  const handleBuy = (cost: number, kind: 'sticker' | 'accessory', id: string, label: string) => {
    const ok = onBuy(cost, kind, id);
    setToast(ok ? `Đã nhận ${label}! 🎉` : 'Chưa đủ sao, chơi thêm nhé! ⭐');
    setTimeout(() => setToast(''), 2000);
  };

  return (
    <div className="mx-auto max-w-2xl px-3 py-5">
      <div className="flex items-center gap-3 mb-4">
        <button
          type="button"
          aria-label="Quay lại"
          onClick={onBack}
          className="h-12 w-12 shrink-0 grid place-items-center rounded-2xl bg-white border-b-4 border-slate-300 text-slate-600 active:border-b-0 active:translate-y-1"
        >
          <ArrowLeft size={26} strokeWidth={2.8} />
        </button>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 flex-1">Góc thú cưng 🐾</h1>
        <StarBadge count={progress.stars} />
      </div>

      <div className="rounded-[2rem] bg-gradient-to-b from-pink-200 to-rose-100 border-4 border-white p-5 text-center">
        <div className="relative inline-block">
          {hat && <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-4xl">{hat.emoji}</span>}
          <motion.button
            type="button"
            aria-label="Đổi thú cưng"
            onClick={() => setPetIndex((i) => (i + 1) % pets.length)}
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="text-8xl"
          >
            {pets[petIndex]}
          </motion.button>
          {face && <span className="absolute top-8 left-1/2 -translate-x-1/2 text-3xl">{face.emoji}</span>}
        </div>
        <input
          value={progress.petName}
          onChange={(e) => onRename(e.target.value.slice(0, 14))}
          aria-label="Tên thú cưng"
          className="mt-3 block mx-auto text-center text-xl font-extrabold text-slate-800 bg-white/80 rounded-2xl border-2 border-white px-4 py-2 max-w-[220px]"
        />
        {foods.length > 0 && (
          <p className="mt-2 text-2xl">{foods.map((f) => f.emoji).join(' ')}</p>
        )}
        <p className="mt-1 text-sm font-bold text-rose-700/80">Bấm vào thú cưng để đổi bạn khác nhé!</p>
      </div>

      <h2 className="mt-6 mb-2 text-xl font-extrabold text-slate-700">Phụ kiện 🎩</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {accessories.map((a) => {
          const owned = progress.petAccessories.includes(a.id);
          return (
            <button
              key={a.id}
              type="button"
              disabled={owned}
              onClick={() => handleBuy(a.cost, 'accessory', a.id, a.label)}
              className={`min-h-[104px] rounded-3xl border-b-4 p-2 ${
                owned ? 'bg-lime-100 border-lime-400' : 'bg-white border-slate-300 active:border-b-0 active:translate-y-1'
              }`}
            >
              <div className="text-4xl">{a.emoji}</div>
              <div className="text-xs font-bold text-slate-600 leading-tight mt-1">{a.label}</div>
              <div className="mt-1 text-sm font-extrabold text-amber-700">{owned ? 'Đã có ✅' : `⭐ ${a.cost}`}</div>
            </button>
          );
        })}
      </div>

      <h2 className="mt-6 mb-2 text-xl font-extrabold text-slate-700">Bộ sưu tập sticker 🌟</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {stickers.map((s) => {
          const owned = progress.unlockedStickers.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              disabled={owned}
              onClick={() => handleBuy(s.cost, 'sticker', s.id, s.label)}
              className={`min-h-[104px] rounded-3xl border-b-4 p-2 ${
                owned ? 'bg-amber-100 border-amber-400' : 'bg-white border-slate-300 active:border-b-0 active:translate-y-1'
              }`}
            >
              <div className={`text-4xl ${owned ? '' : 'grayscale opacity-50'}`}>{s.emoji}</div>
              <div className="text-xs font-bold text-slate-600 leading-tight mt-1">{s.label}</div>
              <div className="mt-1 text-sm font-extrabold text-amber-700 flex items-center justify-center gap-1">
                {owned ? 'Đã mở ✅' : <><Lock size={13} /> ⭐ {s.cost}</>}
              </div>
            </button>
          );
        })}
      </div>

      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 rounded-3xl bg-slate-800 text-white px-5 py-3 text-lg font-extrabold shadow-xl"
        >
          {toast}
        </motion.div>
      )}
    </div>
  );
}
