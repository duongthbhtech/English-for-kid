import { ArrowLeft } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { HomeTab, MarketTab, RoundResults, SquadTab, TableTab, TrainTab } from '../components/football/ClubTabs';
import { ChibiPlayer } from '../components/football/Chibi';
import { Badge } from '../components/football/Kit';
import { MatchView } from '../components/football/MatchView';
import { WordQuiz } from '../components/football/WordQuiz';
import type { SpeechApi } from '../components/games/types';
import { StarBadge } from '../components/ui/StarBadge';
import { CLUBS, COINS_PER_STAR, FOOTBALL_LINES, clubName, clubOf, type Player } from '../data/football';
import { DEFAULT_QUIZ_LEVEL } from '../data/footballQuiz';
import type { SfxName } from '../hooks/useSoundFx';
import type { ClubState, UserProgress } from '../types';
import { bigCelebration, popConfetti } from '../utils/celebrate';
import {
  clubPower, finishRound, matchReward, newClub, nextSeason, overall, positionOf, ratingOf, trainPlayer, withReserves,
} from '../utils/footballEngine';

const TABS = [
  { id: 'home', emoji: '🏟️', label: 'Đội' },
  { id: 'squad', emoji: '📋', label: 'Đội hình' },
  { id: 'train', emoji: '🏃', label: 'Tập' },
  { id: 'market', emoji: '🛒', label: 'Mua bán' },
  { id: 'table', emoji: '🏆', label: 'Bảng' },
] as const;
type Tab = (typeof TABS)[number]['id'];

const QUESTIONS = 5;
const PASS = 4;

type Mode =
  | { name: 'club' }
  | { name: 'match' }
  | { name: 'result'; my: number; theirs: number; reward: number }
  | { name: 'train'; player: Player; asked: number; right: number; used: string[] };

interface Props {
  progress: UserProgress;
  muted: boolean;
  speech: SpeechApi;
  sfx: (n: SfxName) => void;
  onBack: () => void;
  onSave: (c: ClubState) => void;
  onExchange: (stars: number, coins: number) => boolean;
  /** Xong một trận: gửi lên máy chủ nếu gia đình có bật đồng bộ. */
  onMatchDone: () => void;
}

export function FootballScreen({ progress, muted, speech, sfx, onBack, onSave, onExchange, onMatchDone }: Props) {
  const club = useMemo(() => progress.club && withReserves(progress.club), [progress.club]);
  const { speak, stopSpeaking } = speech;
  const [tab, setTab] = useState<Tab>('home');
  /** Đang chọn lại đội; đội cũ chỉ mất khi bé bấm chọn đội mới. */
  const [picking, setPicking] = useState(false);
  const [mode, setMode] = useState<Mode>({ name: 'club' });
  const [note, setNote] = useState<{ text: string; ok: boolean } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    // Trình duyệt mới trả về Promise ở đây, nên không được viết gọn thành giá trị trả về của effect.
    window.scrollTo?.(0, 0);
  }, [mode.name, tab]);

  const tell = (text: string, ok: boolean) => {
    sfx(ok ? 'correct' : 'wrong');
    setNote({ text, ok });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNote(null), 2800);
  };

  const finishMatch = useCallback(
    (my: number, theirs: number) => {
      if (!club) return;
      onSave(finishRound(club, my, theirs));
      setMode({ name: 'result', my, theirs, reward: matchReward(club, my, theirs) });
      onMatchDone();
      if (my > theirs) {
        sfx('win');
        bigCelebration();
      }
      speak(my > theirs ? FOOTBALL_LINES.won : my === theirs ? FOOTBALL_LINES.draw : FOOTBALL_LINES.beaten);
    },
    [club, onSave, onMatchDone, sfx, speak],
  );

  const backToClub = () => {
    stopSpeaking();
    setMode({ name: 'club' });
  };

  if (!club || picking) {
    return (
      <Shell title="Chọn đội của bé ⚽" onBack={club ? () => setPicking(false) : onBack}>
        <p className="mb-3 text-center text-sm font-bold text-slate-600">Mỗi đội có sẵn cầu thủ. Số càng cao đội càng mạnh; chọn đội nhỏ thì thử thách hơn.</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {CLUBS.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-label={`Chọn ${clubName(c)}`}
              onClick={() => {
                onSave(newClub(c.id));
                setPicking(false);
                setTab('home');
                sfx('correct');
                popConfetti();
                speak(FOOTBALL_LINES.welcome);
              }}
              className="grid min-h-[132px] justify-items-center rounded-3xl border-b-4 border-slate-300 bg-white p-2 active:translate-y-1 active:border-b-0"
            >
              <Badge club={c} />
              <span className="text-base font-extrabold leading-tight text-slate-800">{clubName(c)}</span>
              <span className="text-sm font-bold text-slate-600">Sức mạnh {overall(clubPower(c.id))}</span>
            </button>
          ))}
        </div>
      </Shell>
    );
  }

  if (mode.name === 'match') {
    return (
      <main className="mx-auto max-w-2xl px-3 py-4">
        <MatchView club={club} muted={muted} speech={speech} sfx={sfx} onExit={backToClub} onFinish={finishMatch} />
      </main>
    );
  }

  if (mode.name === 'result') {
    const { my, theirs, reward } = mode;
    const [en, vi, emoji] =
      my > theirs ? [FOOTBALL_LINES.won, 'Thắng rồi! Cả đội giỏi quá!', '🎉']
      : my === theirs ? [FOOTBALL_LINES.draw, 'Hoà rồi. Trận đấu hay lắm!', '🤝']
      : [FOOTBALL_LINES.beaten, 'Hôm nay mình thua. Tập thêm rồi đá tiếp nhé!', '💪'];
    return (
      <main className="mx-auto flex max-w-2xl flex-col gap-3 px-3 py-4">
        <section data-testid="match-result" className="rounded-3xl bg-white p-4 text-center">
          <p className="text-6xl">{emoji}</p>
          <p className="text-5xl font-black tabular-nums text-slate-800">{my} - {theirs}</p>
          <p className="mt-1 text-lg font-extrabold text-slate-800">{en}</p>
          <p className="text-sm font-bold text-slate-600">{vi}</p>
          <p className="mt-2 inline-block rounded-2xl bg-amber-100 px-4 py-2 text-lg font-extrabold text-amber-950">+{reward} xu 🪙 · Hạng {positionOf(club)}</p>
          <button type="button" onClick={backToClub} className="mt-3 min-h-[56px] w-full rounded-3xl border-b-4 border-emerald-900 bg-emerald-700 text-xl font-extrabold text-white active:translate-y-1 active:border-b-0">
            Về câu lạc bộ
          </button>
        </section>
        <RoundResults club={club} />
      </main>
    );
  }

  if (mode.name === 'train') {
    const { player, asked, right, used } = mode;
    if (asked >= QUESTIONS) {
      const gain = right >= PASS ? 2 : 1;
      return (
        <Shell title="Xong buổi tập!" onBack={backToClub}>
          <section data-testid="train-result" className="rounded-3xl bg-white p-4 text-center">
            <ChibiPlayer player={player} club={clubOf(club.clubId)} className="mx-auto h-52" />
            <p className="text-xl font-extrabold text-slate-800">{player.name} +{gain} điểm</p>
            <p className="text-base font-bold text-slate-600">Đúng {right}/{QUESTIONS} câu. Giờ bạn ấy được {ratingOf(player, club.boost)} điểm.</p>
            <p className="mt-2 text-sm font-bold text-slate-600">{FOOTBALL_LINES.trained}</p>
            <button type="button" onClick={backToClub} className="mt-3 min-h-[56px] w-full rounded-3xl border-b-4 border-emerald-900 bg-emerald-700 text-xl font-extrabold text-white active:translate-y-1 active:border-b-0">
              Tiếp tục
            </button>
          </section>
        </Shell>
      );
    }
    return (
      <Shell title={`Tập cùng ${player.name}`} onBack={backToClub}>
        <p className="mb-2 text-center text-sm font-extrabold text-slate-600">Câu {asked + 1}/{QUESTIONS} · đúng {right}</p>
        <ChibiPlayer player={player} club={clubOf(club.clubId)} className="mx-auto mb-2 h-36" />
        <WordQuiz
          key={asked}
          level={club.quiz ?? DEFAULT_QUIZ_LEVEL}
          muted={muted}
          used={used}
          speech={speech}
          sfx={sfx}
          onDone={(ok, word) => {
            const next = { ...mode, asked: asked + 1, right: right + +ok, used: [...used, word] };
            setMode(next);
            if (next.asked < QUESTIONS) return;
            onSave(trainPlayer(club, player.id, next.right >= PASS ? 2 : 1));
            popConfetti();
            speak(FOOTBALL_LINES.trained);
          }}
        />
      </Shell>
    );
  }

  const shared = { club, onSave, tell };
  return (
    <Shell
      title={clubName(clubOf(club.clubId))}
      onBack={onBack}
      badge={<Badge club={clubOf(club.clubId)} className="h-11 w-11" />}
      right={
        <span className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
          <span data-testid="coins" className="rounded-full bg-white px-3 py-1.5 text-base font-extrabold tabular-nums text-slate-800">{club.coins} 🪙</span>
          <span className="hidden sm:block"><StarBadge count={progress.stars} /></span>
        </span>
      }
    >
      <nav aria-label="Câu lạc bộ" className="mb-3 grid grid-cols-5 gap-1.5">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-current={tab === t.id ? 'page' : undefined}
            onClick={() => { sfx('click'); setTab(t.id); }}
            className={`grid min-h-[60px] place-items-center rounded-2xl border-b-4 py-1 active:translate-y-1 active:border-b-0 ${tab === t.id ? 'border-emerald-900 bg-emerald-700 text-white' : 'border-slate-300 bg-white text-slate-700'}`}
          >
            <span aria-hidden className="text-2xl leading-none">{t.emoji}</span>
            <span className="text-xs font-extrabold leading-tight">{t.label}</span>
          </button>
        ))}
      </nav>
      {tab === 'home' && (
        <HomeTab
          {...shared}
          stars={progress.stars}
          onExchange={(stars) => onExchange(stars, stars * COINS_PER_STAR)}
          onPlay={() => { sfx('click'); setMode({ name: 'match' }); }}
          onNextSeason={() => {
            const won = positionOf(club) === 1;
            onSave(nextSeason(club));
            sfx('win');
            bigCelebration();
            if (won) speak(FOOTBALL_LINES.champion);
          }}
        />
      )}
      {tab === 'squad' && <SquadTab {...shared} />}
      {tab === 'train' && (
        <TrainTab club={club} tell={tell} onTrain={(player) => { sfx('click'); setMode({ name: 'train', player, asked: 0, right: 0, used: [] }); }} />
      )}
      {tab === 'market' && <MarketTab {...shared} />}
      {tab === 'table' && (
        <TableTab
          club={club}
          onChangeClub={() => {
            if (!window.confirm('Đổi đội thì mất đội, xu, cúp và bảng xếp hạng hiện tại. Bé chắc chưa?')) return;
            setPicking(true);
          }}
        />
      )}
      {note && (
        <p role="status" className={`fixed inset-x-4 bottom-5 z-40 mx-auto max-w-md rounded-2xl px-4 py-3 text-center text-base font-extrabold text-white shadow-lg ${note.ok ? 'bg-emerald-700' : 'bg-slate-800'}`}>
          {note.text}
        </p>
      )}
    </Shell>
  );
}

function Shell({ title, badge, right, onBack, children }: {
  title: string; badge?: ReactNode; right?: ReactNode; onBack: () => void; children: ReactNode;
}) {
  return (
    <main className="mx-auto max-w-2xl px-3 py-4">
      <div className="mb-3 flex items-center gap-2">
        <button type="button" onClick={onBack} aria-label="Quay lại" className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-b-4 border-slate-300 bg-white text-slate-700 active:translate-y-1 active:border-b-0">
          <ArrowLeft size={26} strokeWidth={2.8} />
        </button>
        {badge}
        <h1 className="min-w-0 flex-1 text-xl font-extrabold leading-tight text-slate-800">{title}</h1>
        {right}
      </div>
      {children}
    </main>
  );
}
