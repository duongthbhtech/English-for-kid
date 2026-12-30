import { X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FOOTBALL_LINES, FORMATIONS, clubName, clubOf, playerOf, type Club, type Slot } from '../../data/football';
import type { SfxName } from '../../hooks/useSoundFx';
import type { ClubState, SkillLevel } from '../../types';
import { popConfetti } from '../../utils/celebrate';
import { clubPower, concedeChance, myFixture, myPower, planMatch, ratingOf, scoreChance } from '../../utils/footballEngine';
import type { SpeechApi } from '../games/types';
import { ChibiPlayer } from './Chibi';
import { GoalScene, type Shot, type Zone } from './GoalScene';
import { Badge, awayColor } from './Kit';
import { WordQuiz } from './WordQuiz';

const TICK = 170;
const ZONES: { en: string; vi: string; arrow: string }[] = [
  { en: 'left', vi: 'trái', arrow: '⬅️' },
  { en: 'middle', vi: 'giữa', arrow: '⬆️' },
  { en: 'right', vi: 'phải', arrow: '➡️' },
];
type Phase = 'run' | 'ask' | 'shoot' | 'dive' | 'flight' | 'end';
interface Comment { en: string; vi: string }

const randomZone = () => Math.floor(Math.random() * 3) as Zone;
const otherZone = (z: Zone) => ((z + 1 + Math.floor(Math.random() * 2)) % 3) as Zone;

export function MatchView({ club, level, speech, sfx, onExit, onFinish }: {
  club: ClubState;
  level: SkillLevel;
  speech: SpeechApi;
  sfx: (n: SfxName) => void;
  onExit: () => void;
  onFinish: (my: number, theirs: number) => void;
}) {
  const { speak, speakThen } = speech;
  const [setup] = useState(() => {
    const { home, opponent } = myFixture(club);
    const me = myPower(club);
    const opp = clubPower(opponent, club.squad, club.season);
    return { home, me, opp, mine: clubOf(club.clubId), other: clubOf(opponent), chances: planMatch(me, opp, home) };
  });
  const { home, me, opp, mine, other, chances } = setup;
  const [minute, setMinute] = useState(0);
  const [next, setNext] = useState(0);
  const [phase, setPhase] = useState<Phase>('run');
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const [shot, setShot] = useState<Shot | null>(null);
  const [shooter, setShooter] = useState(() => club.lineup[10]);
  const [comment, setComment] = useState<Comment>({ en: FOOTBALL_LINES.kickoff, vi: 'Trận đấu bắt đầu!' });
  const [used, setUsed] = useState<string[]>([]);
  const [fast, setFast] = useState(false);
  const alive = useRef(true);
  const finished = useRef(false);

  useEffect(() => {
    alive.current = true;
    const t = setTimeout(() => speak(FOOTBALL_LINES.kickoff), 200);
    return () => {
      alive.current = false;
      clearTimeout(t);
    };
  }, [speak]);

  const say = useCallback((en: string, vi: string) => {
    setComment({ en, vi });
    speak(en);
  }, [speak]);

  // Đồng hồ chỉ chạy giữa các cơ hội; lúc bé trả lời hay sút thì đứng lại.
  useEffect(() => {
    if (phase !== 'run') return;
    const at = chances[next]?.minute ?? 90;
    if (minute < at) {
      const t = setTimeout(() => setMinute((m) => m + 1), fast ? TICK / 5 : TICK);
      return () => clearTimeout(t);
    }
    if (next >= chances.length) {
      setPhase('end');
      return;
    }
    setShot(null);
    if (chances[next].mine) {
      const slots = FORMATIONS[club.formation];
      const forwards = club.lineup.filter((_, i) => slots[i].pos === 'FW' || (slots[i].pos === 'MF' && Math.random() < 0.4));
      const id = forwards[Math.floor(Math.random() * forwards.length)];
      setShooter(id);
      setComment({ en: 'Answer to shoot!', vi: `${playerOf(id)?.name} có cơ hội! Trả lời đúng để được sút.` });
      setPhase('ask');
    } else {
      say(FOOTBALL_LINES.dive, 'Đội bạn sắp sút! Chọn hướng cho thủ môn bay người.');
      setPhase('dive');
    }
  }, [phase, minute, next, chances, fast, club, say]);

  useEffect(() => {
    if (phase !== 'end' || finished.current) return;
    finished.current = true;
    onFinish(score[0], score[1]);
  }, [phase, score, onFinish]);

  /** Nói xong và bé nhìn kịp rồi mới đá tiếp. */
  const resume = (line: string, vi: string) => {
    setComment({ en: line, vi });
    const from = Date.now();
    speakThen(line, () => {
      setTimeout(() => {
        if (!alive.current) return;
        setNext((n) => n + 1);
        setPhase('run');
      }, Math.max(0, 1900 - (Date.now() - from)));
    });
  };

  const answered = (right: boolean, word: string) => {
    setUsed((u) => [...u, word]);
    if (right) {
      say(FOOTBALL_LINES.shoot, 'Đúng rồi! Chọn hướng rồi sút nào!');
      setPhase('shoot');
    } else {
      setPhase('flight');
      resume(FOOTBALL_LINES.lost, 'Chưa đúng, mình mất bóng rồi. Lần sau nhé!');
    }
  };

  const shooterCard = playerOf(shooter);
  const name = shooterCard?.name ?? '';
  const shoot = (zone: Zone) => {
    const p = playerOf(shooter);
    const goal = Math.random() < scoreChance(p ? ratingOf(p, club.boost) : 75, me, opp);
    setShot({ zone, keeper: goal ? otherZone(zone) : zone, result: goal ? 'goal' : 'save' });
    setPhase('flight');
    sfx('pop');
    if (goal) {
      setScore(([a, b]) => [a + 1, b]);
      popConfetti();
      resume(FOOTBALL_LINES.goal, `VÀO! ${name} ghi bàn!`);
    } else resume(FOOTBALL_LINES.keeper, 'Thủ môn đội bạn bắt được rồi!');
  };

  const dive = (keeper: Zone) => {
    const zone = randomZone();
    const result = zone === keeper ? 'save' : Math.random() < concedeChance(me, opp) ? 'goal' : 'wide';
    // Bóng ra ngoài thì chỉ bay về hai bên.
    const side = result === 'wide' && zone === 1 ? (keeper === 0 ? 2 : 0) : zone;
    setShot({ zone: side, keeper, result });
    setPhase('flight');
    sfx('pop');
    if (result === 'save') {
      sfx('correct');
      popConfetti();
      resume(FOOTBALL_LINES.save, 'Cản phá tuyệt vời!');
    } else if (result === 'wide') resume(FOOTBALL_LINES.wide, 'Bóng ra ngoài. May quá!');
    else {
      setScore(([a, b]) => [a, b + 1]);
      resume(FOOTBALL_LINES.concede, 'Đội bạn ghi bàn. Cố lên nào!');
    }
  };

  const theirColor = awayColor(mine, other);
  const attacking = phase === 'shoot' || (phase === 'flight' && !!chances[next]?.mine);
  return (
    <div data-testid="match" data-phase={phase} className="flex flex-col gap-3">
      <div className="flex items-center gap-2 rounded-3xl bg-slate-800 p-2.5 text-white">
        <Badge club={mine} className="h-11 w-11" />
        <span className="min-w-0 flex-1 text-left text-xs font-extrabold leading-tight sm:text-sm"><TeamName club={mine} /></span>
        <span className="shrink-0 text-center">
          <span data-testid="score" className="block text-3xl font-black leading-none tabular-nums">{score[0]} - {score[1]}</span>
          <span className="text-xs font-bold tabular-nums">{minute}' · {home ? 'sân nhà' : 'sân khách'}</span>
        </span>
        <span className="min-w-0 flex-1 text-right text-xs font-extrabold leading-tight sm:text-sm"><TeamName club={other} /></span>
        <Badge club={other} className="h-11 w-11" />
      </div>

      <div role="status" className="rounded-2xl bg-amber-100 px-3 py-2 text-center">
        <p className="text-base font-extrabold leading-tight text-slate-800">{comment.en}</p>
        <p className="text-sm font-bold leading-tight text-slate-600">{comment.vi}</p>
      </div>

      {phase === 'ask' ? (
        <>
          <WordQuiz key={next} level={level} used={used} speech={speech} sfx={sfx} onDone={answered} />
          {shooterCard && <ChibiPlayer player={shooterCard} club={mine} number={club.lineup.indexOf(shooter) + 1} className="mx-auto h-40" />}
        </>
      ) : phase === 'shoot' || phase === 'dive' || (phase === 'flight' && shot) ? (
        <>
          <GoalScene shot={shot} shirt={attacking ? theirColor : mine.color} gloves="#fbbf24" />
          {phase !== 'flight' && (
            <div className="grid grid-cols-3 gap-2">
              {ZONES.map((z, i) => (
                <button
                  key={z.en}
                  type="button"
                  aria-label={`${phase === 'shoot' ? 'Sút' : 'Bay'} ${z.vi} (${z.en})`}
                  onClick={() => (phase === 'shoot' ? shoot : dive)(i as Zone)}
                  className={`min-h-[84px] rounded-3xl border-b-4 text-white active:translate-y-1 active:border-b-0 ${phase === 'shoot' ? 'border-emerald-800 bg-emerald-600' : 'border-sky-800 bg-sky-600'}`}
                >
                  <span aria-hidden className="block text-2xl leading-tight">{z.arrow}</span>
                  <span className="block text-lg font-extrabold leading-tight">{z.en}</span>
                  <span className="block text-xs font-bold">{z.vi}</span>
                </button>
              ))}
            </div>
          )}
        </>
      ) : (
        <>
          <Pitch minute={minute} slots={FORMATIONS[club.formation]} mine={mine.color} theirs={theirColor} push={chances[next]?.mine} />
          <button type="button" aria-pressed={fast} onClick={() => setFast((f) => !f)} className="min-h-[48px] self-center rounded-2xl border-b-4 border-slate-300 bg-white px-5 font-extrabold text-slate-700 active:translate-y-1 active:border-b-0">
            {fast ? '▶️ Tốc độ thường' : '⏩ Tua nhanh'}
          </button>
        </>
      )}

      <button
        type="button"
        onClick={() => {
          if (window.confirm('Rời trận bây giờ thì trận này không tính, lát nữa đá lại từ đầu. Bé rời trận nhé?')) onExit();
        }}
        className="flex min-h-[44px] items-center justify-center gap-1 self-center px-4 text-sm font-extrabold text-slate-600"
      >
        <X size={18} /> Rời trận
      </button>
    </div>
  );
}

/** Chỉ xuống dòng ở dấu cách, không ngắt sau "G-". */
const TeamName = ({ club }: { club: Club }) =>
  clubName(club).split(' ').map((w) => <span key={w}><span className="whitespace-nowrap">{w}</span> </span>);

/** Sân nhìn từ trên xuống: đội bé đá từ trái sang phải. Chỉ để xem, kết quả do các cơ hội quyết định. */
function Pitch({ minute, slots, mine, theirs, push }: { minute: number; slots: Slot[]; mine: string; theirs: string; push?: boolean }) {
  const beat = Math.floor(minute / 3);
  const ours = (beat * 7) % 5 < (push ? 4 : 2);
  const shift = ours ? 9 : -9;
  const spot = (s: Slot, i: number, side: 1 | -1) => {
    const depth = 7 + ((90 - s.y) / 75) * 58 + (s.pos === 'GK' ? 0 : side * shift + Math.sin(minute / 4 + i * 2) * 3);
    return { x: side === 1 ? depth : 100 - depth, y: 6 + s.x * 0.5 + (s.pos === 'GK' ? 0 : Math.cos(minute / 5 + i) * 2.5) };
  };
  const team = slots.map((s, i) => spot(s, i, 1));
  const rivals = FORMATIONS['4-3-3'].map((s, i) => spot(s, i + 3, -1));
  const holder = (ours ? team : rivals)[1 + ((beat * 3) % 10)];
  const move = { transition: 'transform 0.5s linear' };
  return (
    <svg viewBox="0 0 100 62" role="img" aria-label="Trận đấu đang diễn ra" className="block w-full rounded-3xl">
      <rect width={100} height={62} fill="#22a35a" />
      {[0, 2, 4, 6, 8].map((i) => <rect key={i} x={i * 10} width={10} height={62} fill="#2bb768" />)}
      <g fill="none" stroke="#fff" strokeWidth={0.6}>
        <path d="M3 3 H97 V59 H3 Z M50 3 V59 M3 17 H17 V45 H3 M97 17 H83 V45 H97" />
        <circle cx={50} cy={31} r={9} />
      </g>
      {[team, rivals].map((side, t) => side.map((p, i) => (
        <circle key={`${t}-${i}`} r={2.3} fill={t ? theirs : mine} stroke={t ? '#1e293b' : '#fff'} strokeWidth={0.8} style={{ ...move, transform: `translate(${p.x}px, ${p.y}px)` }} />
      )))}
      <circle r={1.3} fill="#fff" stroke="#1e293b" strokeWidth={0.6} style={{ ...move, transform: `translate(${holder.x + (ours ? 2.8 : -2.8)}px, ${holder.y + 1}px)` }} />
    </svg>
  );
}
