import { useEffect, useId, useState, type PointerEvent } from 'react';
import { HIDE_ANIMALS, HIDE_SPOTS, foundLine, starsForMistakes, vocab, whereLine, whoLine, type HideSpot } from '../../data/arcade';
import { popConfetti } from '../../utils/celebrate';
import { shuffle } from '../games/types';
import { GameFrame } from '../ui/GameFrame';
import { SpeakerButton } from '../ui/SpeakerButton';
import type { ArcadeGameProps } from './types';

const W = 360;
const H = 440;
/** Tâm của con vật ở từng chỗ trốn, theo toạ độ căn phòng. */
const AT: Record<HideSpot['id'], [number, number]> = {
  curtain: [122, 212],
  shelf: [288, 82],
  lamp: [214, 276],
  chair: [304, 212],
  bed: [80, 363],
  table: [286, 374],
  box: [184, 386],
};

export function HideGame({ level, speech, sfx, onExit, onComplete }: ArcadeGameProps) {
  const { speak, speakThen } = speech;
  const maskId = useId();
  const [hidden] = useState(() => {
    const spots = shuffle([...HIDE_SPOTS]);
    return shuffle(HIDE_ANIMALS[level]).map((word, i) => ({ word, spot: spots[i] }));
  });
  const [turn, setTurn] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [found, setFound] = useState<string[]>([]);
  const [torch, setTorch] = useState<[number, number]>([W / 2, H / 2]);
  const target = hidden[turn];
  // Từ cấp 2, cứ cách một lượt lại hỏi ngược: cho chỗ trốn, tìm xem ai ở đó.
  const question = level !== 'level1' && turn % 2 === 1 ? whoLine(target.spot) : whereLine(target.word);
  const answered = found.includes(target.word);

  useEffect(() => {
    const t = setTimeout(() => speak(question), 400);
    return () => clearTimeout(t);
  }, [question, speak]);

  const shine = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTorch([((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H]);
  };

  const tap = (word: string) => {
    if (answered || found.includes(word)) return;
    if (word !== target.word) {
      sfx('wrong');
      setMistakes((m) => m + 1);
      speak(`That is the ${word}.`);
      return;
    }
    sfx('correct');
    popConfetti();
    setFound([...found, word]);
    speakThen(foundLine(target.spot), () => {
      if (turn + 1 >= hidden.length) onComplete(starsForMistakes(mistakes));
      else setTurn(turn + 1);
    });
  };

  const animal = (id: HideSpot['id']) => {
    const h = hidden.find((x) => x.spot.id === id);
    if (!h) return null;
    const [x, y] = AT[id];
    return (
      <g
        role="button"
        tabIndex={0}
        aria-label={h.word}
        onClick={() => tap(h.word)}
        onKeyDown={(e) => e.key === 'Enter' && tap(h.word)}
        onFocus={() => setTorch([x, y])}
        className="cursor-pointer outline-none"
      >
        <circle cx={x} cy={y} r={24} fill="transparent" />
        <text x={x} y={y} fontSize={40} textAnchor="middle" dominantBaseline="central">{vocab(h.word).emoji}</text>
      </g>
    );
  };

  return (
    <GameFrame title="Trốn tìm 🔦" hint="Rê đèn pin để tìm, thấy thì chạm vào" step={found.length} totalSteps={hidden.length} onExit={onExit}>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-center gap-3 rounded-3xl bg-white/80 p-3">
          <SpeakerButton size="sm" onClick={() => speak(answered ? foundLine(target.spot) : question)} />
          <p role="status" data-answer={target.word} className="text-xl font-extrabold leading-tight text-slate-800">
            {answered ? (
              <>
                {foundLine(target.spot)} <span className="block text-sm text-slate-500">{target.spot.vi}</span>
              </>
            ) : level === 'level3' && mistakes === 0 ? '🔊 nghe nhé' : question}
          </p>
        </div>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          onPointerDown={shine}
          onPointerMove={shine}
          className="mx-auto w-full max-w-[min(480px,54dvh)] touch-none select-none rounded-3xl border-4 border-white"
          role="group"
          aria-label="Căn phòng tối"
        >
          <defs>
            <radialGradient id={`${maskId}g`}>
              <stop offset="65%" stopColor="#000" />
              <stop offset="100%" stopColor="#000" stopOpacity={0} />
            </radialGradient>
            <mask id={maskId}>
              <rect width={W} height={H} fill="#fff" />
              <circle cx={torch[0]} cy={torch[1]} r={74} fill={`url(#${maskId}g)`} />
              {hidden.filter((h) => found.includes(h.word)).map((h) => (
                <circle key={h.word} cx={AT[h.spot.id][0]} cy={AT[h.spot.id][1]} r={34} fill={`url(#${maskId}g)`} />
              ))}
            </mask>
          </defs>
          <rect width={W} height={H} fill="#fde7c3" />
          <rect y={290} width={W} height={150} fill="#d9a066" />
          <rect y={284} width={W} height={8} fill="#b97a3f" />

          {/* Cửa sổ, rồi con vật ló ra sau tấm rèm */}
          <rect x={34} y={44} width={110} height={130} rx={6} fill="#7dc4f0" stroke="#fff" strokeWidth={8} />
          <path d="M89 48 V170 M38 108 H140" stroke="#fff" strokeWidth={5} />
          {animal('curtain')}
          <path d="M20 34 H104 C98 100 112 170 104 246 H20 Z" fill="#ef6f8f" />
          <path d="M42 36 C46 110 38 180 42 246 M64 36 C60 110 70 180 64 246 M86 36 C90 110 80 180 86 246" stroke="#d94c71" strokeWidth={4} fill="none" />
          <rect x={12} y={26} width={150} height={9} rx={4} fill="#8a5a2b" />

          {animal('shelf')}
          <rect x={226} y={102} width={122} height={10} rx={3} fill="#8a5a2b" />
          <path d="M240 112 V126 M334 112 V126" stroke="#8a5a2b" strokeWidth={6} />
          <rect x={232} y={66} width={9} height={36} fill="#3b82f6" />
          <rect x={242} y={72} width={9} height={30} fill="#22c55e" />
          <rect x={328} y={70} width={10} height={32} fill="#f59e0b" />

          <path d="M178 170 V296" stroke="#64748b" strokeWidth={6} />
          <ellipse cx={178} cy={299} rx={22} ry={6} fill="#475569" />
          <path d="M162 128 H194 L206 172 H150 Z" fill="#facc15" />
          {animal('lamp')}

          <rect x={274} y={150} width={60} height={92} rx={10} fill="#34a27a" />
          {animal('chair')}
          <rect x={268} y={234} width={72} height={14} rx={5} fill="#1f7a58" />
          <path d="M276 248 V304 M332 248 V304" stroke="#1f7a58" strokeWidth={8} />

          <rect x={14} y={336} width={136} height={50} fill="#8d5524" />
          {animal('bed')}
          <rect x={8} y={272} width={12} height={116} rx={5} fill="#7c4a1e" />
          <rect x={144} y={300} width={12} height={88} rx={5} fill="#7c4a1e" />
          <rect x={14} y={306} width={136} height={32} rx={8} fill="#60a5fa" />
          <rect x={20} y={292} width={46} height={22} rx={10} fill="#fff" />

          {animal('table')}
          <rect x={222} y={330} width={130} height={14} rx={5} fill="#a16207" />
          <path d="M234 344 V412 M340 344 V412" stroke="#a16207" strokeWidth={10} />

          <rect x={156} y={390} width={56} height={10} fill="#8a6239" />
          {animal('box')}
          <rect x={152} y={398} width={64} height={36} rx={3} fill="#c98f52" />
          <path d="M184 398 V434" stroke="#b07a3f" strokeWidth={8} />

          <rect width={W} height={H} fill="#0b1238" opacity={0.93} mask={`url(#${maskId})`} pointerEvents="none" />
        </svg>
      </div>
    </GameFrame>
  );
}
