import type { Club, Player } from '../../data/football';
import { ChibiBack, ChibiKeeper } from './Chibi';

const INK = '#2b1b17';
export type Zone = 0 | 1 | 2;
export interface Shot { zone: Zone; keeper: Zone; result: 'goal' | 'save' | 'wide' }
export interface Side { player: Player; club: Club; number: number }

const X = [72, 160, 248];
const ZONES = [
  { en: 'left', vi: 'trái' },
  { en: 'middle', vi: 'giữa' },
  { en: 'right', vi: 'phải' },
];
const CROWD = Array.from({ length: 48 }, (_, i) => ({
  x: 7 + (i % 16) * 20.5 + (Math.floor(i / 16) % 2) * 9,
  y: 15 + Math.floor(i / 16) * 17,
  skin: ['#ffe0c7', '#dba878', '#7a4c33', '#f7cda6'][(i * 5) % 4],
  hair: ['#2a2024', '#6d4427', '#f3c74e', '#2a2024', '#c9602b'][(i * 3) % 5],
}));

/**
 * Khung thành nhìn từ sau lưng người sút. Bé bấm thẳng vào chỗ muốn sút (hoặc muốn thủ môn bay tới).
 * `shot` rỗng là đang chờ bé chọn.
 */
export function GoalScene({ shot, keeper, shooter, fans, mode, onPick }: {
  shot: Shot | null;
  keeper: Side;
  shooter: Side;
  /** Màu áo của khán giả. */
  fans: [string, string];
  mode: 'shoot' | 'dive';
  onPick: (z: Zone) => void;
}) {
  const lean = shot ? shot.keeper - 1 : 0;
  const ball = !shot
    ? { x: 176, y: 262, scale: 1 }
    : shot.result === 'wide'
      ? { x: shot.zone === 0 ? 12 : 308, y: 58, scale: 0.6 }
      : { x: X[shot.zone] + (shot.result === 'save' ? lean * 14 : 0), y: shot.result === 'save' ? (lean ? 104 : 84) : shot.zone === 1 ? 82 : 92, scale: 0.65 };
  return (
    <div className="relative overflow-hidden rounded-3xl border-4 border-white sm:mx-auto sm:w-full sm:max-w-lg">
      <svg viewBox="0 0 320 290" aria-hidden className="block w-full">
        <rect width={320} height={160} fill="#33507e" />
        {CROWD.map((c, i) => (
          <g key={i} transform={`translate(${c.x} ${c.y})`}>
            <path d="M-9 17 C-9 7 9 7 9 17 Z" fill={fans[i % 3 ? 0 : 1]} />
            <circle r={6.5} fill={c.skin} />
            <path d="M-7 0 C-8 -10 8 -10 7 0 C3 -4 -3 -4 -7 0 Z" fill={c.hair} />
          </g>
        ))}
        <rect y={62} width={320} height={90} fill="#1e3a5f" />
        <rect y={148} width={320} height={142} fill="#0b8a55" />
        <path d="M0 148 H320 V168 H0 Z M0 194 H320 V224 H0 Z M0 256 H320 V290 H0 Z" fill="#12a066" />
        <path d="M0 178 H320" stroke="#fff" strokeOpacity={0.55} strokeWidth={2.5} />
        <ellipse cx={176} cy={273} rx={9} ry={2.6} fill="#fff" opacity={0.8} />

        {/* lưới có chiều sâu */}
        <path d="M30 40 H290 L272 58 V140 L290 150 H30 L48 140 V58 Z" fill="#fff" opacity={0.12} />
        <g stroke="#fff" strokeOpacity={0.45} strokeWidth={1} fill="none">
          {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${30 + i * 18.57} 40 L${48 + i * 16} 58 V140`} />)}
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M30 ${40 + i * 21} L48 ${58 + i * 16.4} H272 L290 ${40 + i * 21}`} />)}
        </g>
        <path d="M30 151 V40 H290 V151" fill="none" stroke={INK} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" />
        <path d="M30 151 V40 H290 V151" fill="none" stroke="#fff" strokeWidth={6.5} strokeLinejoin="round" strokeLinecap="round" />

        <ellipse cx={160 + lean * 60} cy={156} rx={30} ry={4} fill="#000" opacity={0.18} />
        <g data-testid="keeper" style={{ transform: `translate(${160 + lean * 34}px, ${shot && !lean ? 150 : 156}px) rotate(${lean * 58}deg)`, transition: shot ? 'transform 0.4s ease-out' : undefined }}>
          <g transform="translate(-33 -102) scale(0.55)"><ChibiKeeper player={keeper.player} club={keeper.club} diving={!!shot} /></g>
        </g>

        <ellipse cx={122} cy={281} rx={24} ry={4} fill="#000" opacity={0.18} />
        <g style={{ transform: `translate(${shot ? 104 : 92}px, ${shot ? 186 : 192}px) rotate(${shot ? 5 : 0}deg)`, transition: shot ? 'transform 0.18s ease-out' : undefined }}>
          <g transform="scale(0.48)"><ChibiBack player={shooter.player} club={shooter.club} number={shooter.number} /></g>
        </g>

        <g data-testid="shot" data-result={shot?.result} style={{ transform: `translate(${ball.x}px, ${ball.y}px) scale(${ball.scale})`, transition: shot ? 'transform 0.45s ease-out' : undefined }}>
          <circle r={13} fill="#fff" stroke={INK} strokeWidth={2.6} />
          <path d="M0 -6 L6 -1.5 L3.6 5 H-3.6 L-6 -1.5 Z" fill={INK} />
          <path d="M0 -6 V-12 M6 -1.5 L11.6 -4 M3.6 5 L7 10 M-3.6 5 L-7 10 M-6 -1.5 L-11.6 -4" stroke={INK} strokeWidth={1.8} />
          <path d="M-8 -6 C-6 -9 -4 -10 -1 -10.5" stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" />
        </g>
      </svg>
      {!shot && (
        <div className="absolute inset-x-[7%] top-[11%] grid h-[59.5%] grid-cols-3">
          {ZONES.map((z, i) => (
            <button
              key={z.en}
              type="button"
              aria-label={`${mode === 'shoot' ? 'Sút' : 'Bay'} ${z.vi} (${z.en})`}
              onClick={() => onPick(i as Zone)}
              className="group flex flex-col items-center justify-between rounded-2xl active:bg-white/30"
            >
              <svg viewBox="0 0 60 60" aria-hidden className={`mt-[6%] w-[62%] motion-safe:animate-pulse ${i === 1 ? 'invisible' : ''}`}>
                <circle cx={30} cy={30} r={25} fill={mode === 'shoot' ? '#f43f5e' : '#0ea5e9'} fillOpacity={0.6} stroke="#fff" strokeWidth={4} strokeDasharray="9 6" />
                <circle cx={30} cy={30} r={7} fill="#fff" />
              </svg>
              <span className={`w-[94%] rounded-2xl border-b-4 py-1 text-center text-white group-active:translate-y-1 group-active:border-b-0 ${mode === 'shoot' ? 'border-rose-900 bg-rose-600' : 'border-sky-900 bg-sky-700'}`}>
                <span className="block text-lg font-extrabold leading-tight">{z.en}</span>
                <span className="block text-xs font-bold leading-tight">{z.vi}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
