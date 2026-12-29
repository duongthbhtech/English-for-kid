import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { ARCADE_LINES, LETTER_WORDS, TRACE_WORDS, letterLine, vocab } from '../../data/arcade';
import { popConfetti } from '../../utils/celebrate';
import { shuffle } from '../games/types';
import { GameFrame } from '../ui/GameFrame';
import { SpeakerButton } from '../ui/SpeakerButton';
import { strokesOf } from './letterStrokes';
import type { ArcadeGameProps } from './types';

type Point = { x: number; y: number };
const STEP = 4;
/** Ngón tay lệch khỏi nét bao xa vẫn tính. */
const REACH = 19;

function samplePath(d: string, dx: number): Point[] {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  const length = path.getTotalLength();
  const n = Math.max(1, Math.round(length / STEP));
  return Array.from({ length: n + 1 }, (_, i) => {
    const p = path.getPointAtLength((length * i) / n);
    return { x: p.x + dx, y: p.y };
  });
}

const line = (points: Point[]) => `M${points.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L')}`;

export function TraceGame({ level, speech, sfx, onExit, onComplete }: ArcadeGameProps) {
  const { speak, speakThen } = speech;
  const wholeWord = level === 'level3';
  // Cấp 1 chữ hoa, cấp 2 chữ thường, cấp 3 viết cả từ.
  const [rounds] = useState(() => {
    if (wholeWord) return shuffle(TRACE_WORDS).slice(0, 3);
    const letters = shuffle(Object.keys(LETTER_WORDS)).slice(0, 4);
    return level === 'level1' ? letters.map((l) => l.toUpperCase()) : letters;
  });
  const [round, setRound] = useState(0);
  /** Đang ở nét thứ mấy, đã tô tới điểm nào của nét đó. */
  const [pos, setPos] = useState({ stroke: 0, point: 0 });
  const text = rounds[round];
  const word = wholeWord ? text : LETTER_WORDS[text.toLowerCase()];
  const said = wholeWord ? `${text}.` : letterLine(text.toLowerCase());

  const strokes = useMemo(() => [...text].flatMap((ch, i) => strokesOf(ch).map((d) => samplePath(d, i * 100))), [text]);
  const done = pos.stroke >= strokes.length;
  const last = useRef<Point | null>(null);

  useEffect(() => {
    const intro = round === 0 ? `${wholeWord ? ARCADE_LINES.traceWord : ARCADE_LINES.trace} ` : '';
    const t = setTimeout(() => speak(intro + said), 400);
    return () => clearTimeout(t);
  }, [round, said, speak, wholeWord]);

  const follow = (e: PointerEvent<SVGSVGElement>, start: boolean) => {
    if (done || (!start && !last.current)) return;
    const r = e.currentTarget.getBoundingClientRect();
    const box = e.currentTarget.viewBox.baseVal;
    const now = { x: ((e.clientX - r.left) / r.width) * box.width, y: ((e.clientY - r.top) / r.height) * box.height };
    const from = start ? now : last.current!;
    last.current = now;

    let { stroke, point } = pos;
    // Kéo nhanh thì trình duyệt chỉ báo vài điểm: đi dọc đoạn giữa hai lần báo.
    const hops = Math.max(1, Math.ceil(Math.hypot(now.x - from.x, now.y - from.y) / STEP));
    for (let h = 1; h <= hops && stroke < strokes.length; h++) {
      const x = from.x + ((now.x - from.x) * h) / hops;
      const y = from.y + ((now.y - from.y) * h) / hops;
      const path = strokes[stroke];
      for (let k = 0; k < 3 && point < path.length; k++) {
        if (Math.hypot(path[point].x - x, path[point].y - y) > REACH) break;
        point++;
      }
      if (point >= path.length) {
        stroke++;
        point = 0;
        // Hết nét thì nhấc tay, như viết thật.
        last.current = null;
        break;
      }
    }
    if (stroke === pos.stroke && point === pos.point) return;
    setPos({ stroke, point });
    if (stroke === pos.stroke) return;
    if (stroke < strokes.length) return sfx('pop');

    sfx('correct');
    popConfetti();
    speakThen(`${word}. Great job!`, () => {
      if (round + 1 >= rounds.length) return onComplete(3);
      setPos({ stroke: 0, point: 0 });
      setRound(round + 1);
    });
  };

  const lift = () => {
    last.current = null;
  };
  const next = done ? null : strokes[pos.stroke][Math.min(pos.point, strokes[pos.stroke].length - 1)];

  return (
    <GameFrame title="Tập viết chữ ✍️" hint="Đặt tay vào chấm xanh rồi tô theo nét" step={round} totalSteps={rounds.length} onExit={onExit}>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-center gap-4 rounded-3xl bg-white/80 p-3">
          <SpeakerButton size="sm" onClick={() => speak(said)} />
          <span className="text-5xl leading-none">{vocab(word).emoji}</span>
          <span className="text-2xl font-extrabold text-slate-800">{word}</span>
        </div>
        <svg
          viewBox={`0 0 ${text.length * 100} 145`}
          role="img"
          aria-label={`Viết ${text}`}
          data-testid="trace"
          data-next={next ? `${next.x},${next.y}` : ''}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            follow(e, true);
          }}
          onPointerMove={(e) => follow(e, false)}
          onPointerUp={lift}
          onPointerCancel={lift}
          className={`mx-auto w-full touch-none rounded-3xl border-4 border-white bg-white ${wholeWord ? '' : 'max-w-[min(420px,42dvh)]'}`}
        >
          <path d={`M0 105 H${text.length * 100}`} stroke="#bae6fd" strokeWidth={1.5} />
          <path d={`M0 52 H${text.length * 100}`} stroke="#bae6fd" strokeWidth={1.5} strokeDasharray="4 4" />
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {strokes.map((s, i) => <path key={i} d={line(s)} stroke="#e2e8f0" strokeWidth={17} />)}
            {strokes.map((s, i) => i >= pos.stroke && <path key={i} d={line(s)} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="3 5" />)}
            {strokes.map((s, i) => {
              const upTo = i < pos.stroke ? s.length : i === pos.stroke ? pos.point : 0;
              return upTo > 0 && <path key={i} d={line(s.slice(0, Math.max(2, upTo)))} stroke="#f43f5e" strokeWidth={15} />;
            })}
          </g>
          {next && (
            <g pointerEvents="none">
              <circle cx={next.x} cy={next.y} r={8} fill="#16a34a" stroke="#fff" strokeWidth={2} />
              <text x={next.x} y={next.y + 0.5} fontSize={9} fontWeight={800} fill="#fff" textAnchor="middle" dominantBaseline="central">
                {pos.stroke + 1}
              </text>
            </g>
          )}
        </svg>
        <p className="text-center text-base font-bold text-slate-600">{done ? 'Đẹp quá! 🎉' : `Nét ${pos.stroke + 1} trên ${strokes.length}`}</p>
      </div>
    </GameFrame>
  );
}
