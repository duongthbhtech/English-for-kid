import { Flame, Lock, LogOut, PawPrint, Volume2, VolumeX } from 'lucide-react';
import { StarBadge } from '../ui/StarBadge';
import { LEVELS, LEVEL_META } from '../../data/levels';
import type { SkillLevel, UserProgress } from '../../types';

interface Props {
  progress: UserProgress;
  muted: boolean;
  onToggleMute: () => void;
  onChangeLevel: (level: SkillLevel) => void;
  onOpenPet: () => void;
  onHome: () => void;
  onLogout: () => void;
  userName: string;
  unlockedLevels: SkillLevel[];
}

export function Header({ progress, muted, onToggleMute, onChangeLevel, onOpenPet, onHome, onLogout, userName, unlockedLevels }: Props) {
  return (
    <header className="sticky top-0 z-20 backdrop-blur bg-white/70 border-b-2 border-white">
      <div className="mx-auto max-w-4xl px-3 py-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onHome}
          aria-label="Về bản đồ"
          className="h-12 w-12 shrink-0 grid place-items-center rounded-2xl bg-white border-b-4 border-slate-300 text-3xl active:border-b-0 active:translate-y-1"
        >
          {progress.avatar}
        </button>

        <span className="hidden sm:block shrink-0 max-w-[90px] truncate text-base font-extrabold text-slate-700">
          {userName}
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          <StarBadge count={progress.stars} size="sm" />
          {progress.streakDays > 0 && (
            <div className="flex items-center gap-1 rounded-full bg-orange-100 border-2 border-orange-300 px-2.5 py-1 text-sm font-extrabold text-orange-700">
              <Flame size={15} className="fill-orange-400 text-orange-500" />
              {progress.streakDays}
            </div>
          )}
        </div>

        {/* Trên máy hẹp, bộ chọn cấp xuống hàng riêng thay vì làm tràn trang. */}
        <div className="order-last w-full sm:order-none sm:w-auto sm:ml-2 flex items-center justify-center gap-1 rounded-full bg-white border-2 border-slate-200 p-1">
          {LEVELS.map((lv) => {
            const open = unlockedLevels.includes(lv);
            return (
              <button
                key={lv}
                type="button"
                disabled={!open}
                onClick={() => onChangeLevel(lv)}
                aria-label={open ? `Cấp ${LEVEL_META[lv].label}` : `${LEVEL_META[lv].label} — chưa mở khoá`}
                className={`h-9 px-2 rounded-full text-base font-extrabold transition-colors ${
                  progress.level === lv
                    ? 'bg-amber-300 text-amber-950'
                    : open
                      ? 'text-slate-400 hover:bg-slate-100'
                      : 'text-slate-300'
                }`}
              >
                {open ? LEVEL_META[lv].emoji : <Lock size={15} />}
              </button>
            );
          })}
        </div>

        <div className="ml-auto flex items-center gap-1.5">
        <button
          type="button"
          onClick={onOpenPet}
          aria-label="Thú cưng & sticker"
          className="h-12 w-12 shrink-0 grid place-items-center rounded-2xl bg-pink-200 border-b-4 border-pink-400 text-pink-800 active:border-b-0 active:translate-y-1"
        >
          <PawPrint size={24} strokeWidth={2.6} />
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}
          className="h-12 w-12 shrink-0 grid place-items-center rounded-2xl bg-white border-b-4 border-slate-300 text-slate-600 active:border-b-0 active:translate-y-1"
        >
          {muted ? <VolumeX size={24} strokeWidth={2.6} /> : <Volume2 size={24} strokeWidth={2.6} />}
        </button>

        <button
          type="button"
          onClick={onLogout}
          aria-label="Đổi người chơi"
          className="h-12 w-12 shrink-0 grid place-items-center rounded-2xl bg-white border-b-4 border-slate-300 text-slate-600 active:border-b-0 active:translate-y-1"
        >
          <LogOut size={22} strokeWidth={2.6} />
        </button>
        </div>
      </div>
    </header>
  );
}
