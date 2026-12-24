import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { PET_SPECIES, STAGE_NAMES, stageOf } from '../../data/pet';
import { allPets, unlockState } from '../../utils/petCollection';
import { outfitOf } from '../../utils/petWearing';
import { PetAvatar } from './PetAvatar';
import type { PetArt, UserProgress } from '../../types';

/** Loài chưa mở khoá vẽ thành bóng xám — bé thấy dáng con thú mà chưa thấy màu. */
const SHADOW: Partial<PetArt> = {
  body: '#d5d8e0', shade: '#aab0bd', belly: '#e6e8ee', line: '#8b92a3',
  limb: undefined, earInner: '#aab0bd', mane: undefined, bow: undefined,
};

/**
 * Bảng thú: cả 10 loài trong một bảng.
 *
 * Ba trạng thái, cố ý nhìn là biết ngay: đã nuôi (có màu, có nút bế) · mở khoá rồi
 * mà chưa nhận (có màu + nút nhận trứng) · còn khoá (bóng xám + điều kiện và số
 * đang có trên tổng cần). Số đang có để bé biết còn thiếu bao nhiêu chứ không chỉ
 * biết là "chưa được".
 */
export function PetDex({
  progress,
  activeId,
  onAdopt,
  onSwitch,
}: {
  progress: UserProgress;
  activeId: string;
  onAdopt: (speciesId: string) => void;
  onSwitch: (speciesId: string) => void;
}) {
  const pets = allPets(progress);
  const owned = new Set(pets.map((p) => p.species));

  return (
    <section className="mt-6">
      <h2 className="mb-2 flex items-center gap-2 text-base font-extrabold text-slate-700">
        🐾 Bảng thú
        <span className="rounded-full bg-amber-200 px-2.5 py-1 text-xs font-extrabold text-amber-900">
          đã có {owned.size}/{PET_SPECIES.length}
        </span>
      </h2>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {PET_SPECIES.map((sp) => {
          const mine = pets.find((p) => p.species === sp.id);
          const u = unlockState(sp, progress);
          const isActive = sp.id === activeId;
          const stage = mine ? stageOf(mine.carePoints) : 1;

          return (
            <motion.div
              key={sp.id}
              data-testid={`pet-${sp.id}`}
              whileTap={mine || u.open ? { scale: 0.97 } : undefined}
              className={`rounded-3xl border-b-4 p-2.5 text-center ${
                isActive
                  ? 'bg-amber-100 border-amber-400'
                  : mine
                    ? 'bg-white border-slate-300'
                    : u.open
                      ? 'bg-emerald-50 border-emerald-300'
                      : 'bg-slate-100 border-slate-300'
              }`}
            >
              <div className="relative grid place-items-center">
                <PetAvatar
                  art={u.open || mine ? sp.art : { ...sp.art, ...SHADOW }}
                  stage={(mine ? stage : 1) as 0 | 1 | 2 | 3}
                  mood={isActive ? 'happy' : 'ok'}
                  size={72}
                  wear={mine && outfitOf(mine)}
                />
                {!u.open && !mine && (
                  <span className="absolute right-0 top-0 grid h-7 w-7 place-items-center rounded-full bg-slate-500 text-white">
                    <Lock size={14} />
                  </span>
                )}
              </div>

              <p className="truncate text-sm font-extrabold text-slate-800">{mine?.name ?? sp.nameVi}</p>
              <p className="truncate text-[11px] font-bold text-slate-400">{sp.nameEn}</p>

              {mine ? (
                <>
                  <p className="text-[11px] font-extrabold text-slate-500">{STAGE_NAMES[stage]}</p>
                  {isActive ? (
                    <p className="mt-1 rounded-xl bg-amber-300 py-1.5 text-xs font-extrabold text-amber-950">
                      Đang bế 💛
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSwitch(sp.id)}
                      className="mt-1 w-full rounded-xl bg-sky-400 py-1.5 text-xs font-extrabold text-white"
                    >
                      Bế con này
                    </button>
                  )}
                </>
              ) : u.open ? (
                <button
                  type="button"
                  onClick={() => onAdopt(sp.id)}
                  className="mt-1 w-full rounded-xl bg-emerald-500 py-1.5 text-xs font-extrabold text-white"
                >
                  Nhận trứng 🥚
                </button>
              ) : (
                <>
                  <p className="text-[11px] font-extrabold text-slate-500">{u.labelVi}</p>
                  <p className="mt-1 rounded-xl bg-slate-200 py-1.5 text-xs font-extrabold text-slate-600">
                    {Math.min(u.have, u.need)}/{u.need}
                  </p>
                </>
              )}
            </motion.div>
          );
        })}
      </div>

      <p className="mt-2 text-center text-xs font-bold text-slate-400">
        Con đang bế lớn nhanh nhất. Mấy con ở chuồng vẫn lớn theo, chỉ chậm hơn — và
        không bao giờ đói hay bẩn khi bé chưa bế tới.
      </p>
    </section>
  );
}
