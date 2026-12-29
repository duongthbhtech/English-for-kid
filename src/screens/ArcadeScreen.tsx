import { motion } from 'framer-motion';
import { ArrowLeft, Star } from 'lucide-react';
import { useRef, useState, type ReactElement } from 'react';
import { CafeGame } from '../components/arcade/CafeGame';
import { CatchGame } from '../components/arcade/CatchGame';
import { HideGame } from '../components/arcade/HideGame';
import { ShadowGame } from '../components/arcade/ShadowGame';
import { SortGame } from '../components/arcade/SortGame';
import { TraceGame } from '../components/arcade/TraceGame';
import type { ArcadeGameProps } from '../components/arcade/types';
import type { SpeechApi } from '../components/games/types';
import { WinOverlay } from '../components/ui/WinOverlay';
import { ARCADE_GAMES } from '../data/arcade';
import { LEVEL_META } from '../data/levels';
import type { SfxName } from '../hooks/useSoundFx';
import type { ArcadeGameId, UserProgress } from '../types';
import { bigCelebration } from '../utils/celebrate';

const GAMES: Record<ArcadeGameId, (p: ArcadeGameProps) => ReactElement> = {
  catch: CatchGame,
  cafe: CafeGame,
  hide: HideGame,
  sort: SortGame,
  shadow: ShadowGame,
  trace: TraceGame,
};

interface Props {
  progress: UserProgress;
  speech: SpeechApi;
  sfx: (n: SfxName) => void;
  onBack: () => void;
  onFinish: (gameId: ArcadeGameId, stars: number) => void;
}

export function ArcadeScreen({ progress, speech, sfx, onBack, onFinish }: Props) {
  const [play, setPlay] = useState<{ id: ArcadeGameId; run: number } | null>(null);
  const [won, setWon] = useState<number | null>(null);
  // Câu khen cuối ván còn hẹn giờ chạy sau khi bé đã thoát: ván đã bỏ thì không thưởng nữa.
  const run = useRef(0);

  const open = (id: ArcadeGameId | null) => {
    sfx('click');
    speech.stopSpeaking();
    run.current++;
    setWon(null);
    setPlay(id && { id, run: run.current });
  };

  if (play) {
    const Game = GAMES[play.id];
    return (
      <main className="mx-auto max-w-3xl px-3 py-4">
        <Game
          key={play.run}
          level={progress.level}
          speech={speech}
          sfx={sfx}
          pet={progress.pet}
          onExit={() => open(null)}
          onComplete={(stars) => {
            if (play.run !== run.current || won !== null) return;
            sfx('win');
            bigCelebration();
            setWon(stars);
            onFinish(play.id, stars);
          }}
        />
        {won !== null && <WinOverlay stars={won} isLastGame={false} onNext={() => open(null)} onReplay={() => open(play.id)} />}
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-3 py-4">
      <div className="mb-4 flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Quay lại"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-b-4 border-slate-300 bg-white text-slate-700 active:translate-y-1 active:border-b-0"
        >
          <ArrowLeft size={26} strokeWidth={2.8} />
        </button>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Khu trò chơi 🎡</h1>
          <p className="text-sm font-bold text-slate-500">
            Cấp {LEVEL_META[progress.level].label} {LEVEL_META[progress.level].emoji}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {ARCADE_GAMES.map((g) => {
          const best = progress.arcade?.[g.id] ?? 0;
          return (
            <motion.button
              key={g.id}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => open(g.id)}
              className={`flex min-h-[190px] flex-col items-center justify-center rounded-[2rem] border-b-[6px] border-black/20 bg-gradient-to-br p-3 text-center ${g.color}`}
            >
              <span className="text-6xl leading-none">{g.emoji}</span>
              <span className="mt-2 text-xl font-extrabold leading-tight text-white">{g.title}</span>
              <span className="text-sm font-bold leading-tight text-white">{g.blurb}</span>
              <span role="img" aria-label={`${best} trên 3 sao`} className="mt-2 flex gap-0.5 rounded-full bg-white px-2 py-1">
                {[1, 2, 3].map((n) => (
                  <Star key={n} size={18} className={n <= best ? 'fill-amber-400 text-amber-500' : 'text-slate-300'} />
                ))}
              </span>
            </motion.button>
          );
        })}
      </div>
    </main>
  );
}
