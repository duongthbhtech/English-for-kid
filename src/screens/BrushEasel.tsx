import { ArrowLeft, Check, Download, RotateCcw, Undo2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { ColoringCanvas } from '../components/ui/ColoringCanvas';
import { PaintPalette } from '../components/ui/PaintPalette';
import type { SpeechApi } from '../components/games/types';
import { paintOf, type ColoringPicture } from '../data/coloring';
import type { SfxName } from '../hooks/useSoundFx';
import { bigCelebration } from '../utils/celebrate';
import { loadPainting, savePainting } from '../utils/paintingStore';
import { savePicture } from '../utils/savePicture';

/** Tranh vẽ trên khung 300, giấy vẽ thật 900 điểm ảnh cho nét. */
const SCALE = 3;
const SIZE = 300 * SCALE;
const MAX_UNDO = 8;
/** Tô được chừng này thì tính là xong: bé nhỏ khó tô kín từng góc. */
const ENOUGH = 0.5;

const BRUSHES = [
  { id: 'small', label: 'Bút nhỏ', width: 9, dot: 10 },
  { id: 'medium', label: 'Bút vừa', width: 20, dot: 18 },
  { id: 'large', label: 'Bút to', width: 38, dot: 28 },
] as const;

const roundButton = 'grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-b-4 border-slate-300 bg-white text-slate-700 active:translate-y-1 active:border-b-0 disabled:opacity-40';

/** Màu sáp: chỗ đậm chỗ nhạt như bút sáp thật, tô đi tô lại thì đậm dần. */
function crayon(ctx: CanvasRenderingContext2D, hex: string): CanvasPattern | string {
  const tile = document.createElement('canvas');
  tile.width = tile.height = 96;
  const t = tile.getContext('2d')!;
  t.fillStyle = hex;
  t.fillRect(0, 0, 96, 96);
  const img = t.getImageData(0, 0, 96, 96);
  for (let i = 3; i < img.data.length; i += 4) img.data[i] = Math.random() < 0.12 ? 90 : 150 + Math.random() * 105;
  t.putImageData(img, 0, 0);
  return ctx.createPattern(tile, 'repeat') ?? hex;
}

function copyOf(canvas: HTMLCanvasElement): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = SIZE;
  c.getContext('2d')!.drawImage(canvas, 0, 0);
  return c;
}

/** Phần giấy đã có màu, 0–1. */
function coverage(canvas: HTMLCanvasElement): number {
  const n = 60;
  const small = document.createElement('canvas');
  small.width = small.height = n;
  const ctx = small.getContext('2d')!;
  ctx.drawImage(canvas, 0, 0, n, n);
  const { data } = ctx.getImageData(0, 0, n, n);
  let painted = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] > 60) painted++;
  return painted / (n * n);
}

interface Stroke {
  pointer: number;
  x: number;
  y: number;
  midX: number;
  midY: number;
}

/**
 * Tô bằng bút: bé rê ngón tay, nét chỉ hiện trong mảng mà bé đặt bút xuống nên không lem.
 * Nét vẽ nằm trên một canvas trong suốt, nhân màu với tranh bên dưới để viền đen luôn còn.
 */
export function BrushEasel({ picture, accountId, speech, sfx, onBack, onDone }: {
  picture: ColoringPicture;
  accountId: string;
  speech: SpeechApi;
  sfx: (n: SfxName) => void;
  onBack: () => void;
  onDone: () => number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const stroke = useRef<Stroke | null>(null);
  const lastPart = useRef('');
  const dirty = useRef(false);
  const [past, setPast] = useState<HTMLCanvasElement[]>([]);
  const [paintId, setPaintId] = useState('red');
  const [brush, setBrush] = useState<(typeof BRUSHES)[number]>(BRUSHES[1]);
  const [note, setNote] = useState('Chọn màu rồi rê ngón tay để tô nhé!');

  const shapes = useMemo(() => picture.pieces.map(([part, d]) => ({ part, path: new Path2D(d) })), [picture]);
  /** Mặt nạ "mọi chỗ trừ mảng này", để mảng nằm trên che được nét của mảng dưới. */
  const holes = useMemo(() => picture.pieces.map(([, d]) => new Path2D(`M -50 -50 H 350 V 350 H -50 z ${d}`)), [picture]);

  const save = async () => {
    const el = canvas.current;
    if (!el || !dirty.current) return;
    dirty.current = false;
    const png = await new Promise<Blob | null>((done) => el.toBlob(done, 'image/png'));
    if (png) await savePainting(accountId, picture.id, png).catch(() => undefined);
  };
  const saveRef = useRef(save);
  useEffect(() => {
    saveRef.current = save;
  });

  useEffect(() => {
    let gone = false;
    void loadPainting(accountId, picture.id).then(async (png) => {
      if (!png) return;
      const img = await createImageBitmap(png);
      const ctx = canvas.current?.getContext('2d');
      if (gone || !ctx) return;
      // Bé có thể đã vẽ trong lúc chờ: đặt tranh cũ xuống dưới.
      ctx.globalCompositeOperation = 'destination-over';
      ctx.drawImage(img, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
    }).catch(() => undefined);
    return () => {
      gone = true;
    };
  }, [accountId, picture.id]);

  // Rời màn bằng nút nào thì nét cuối cũng phải được cất.
  useEffect(() => {
    const flush = () => void saveRef.current();
    const timer = window.setInterval(() => {
      if (!stroke.current) flush();
    }, 2500);
    document.addEventListener('visibilitychange', flush);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', flush);
    };
  }, []);

  const pointAt = (e: { clientX: number; clientY: number }) => {
    const r = canvas.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * SIZE, y: ((e.clientY - r.top) / r.height) * SIZE };
  };

  const start = (e: PointerEvent<HTMLCanvasElement>) => {
    if (stroke.current || e.button !== 0) return;
    const el = canvas.current!;
    const ctx = el.getContext('2d')!;
    const { x, y } = pointAt(e);
    let i = shapes.length - 1;
    while (i >= 0 && !ctx.isPointInPath(shapes[i].path, x / SCALE, y / SCALE)) i--;
    if (i < 0) return;
    el.setPointerCapture(e.pointerId);
    setPast((h) => [...h.slice(1 - MAX_UNDO), copyOf(el)]);

    ctx.save();
    ctx.scale(SCALE, SCALE);
    ctx.clip(shapes[i].path);
    for (const hole of holes.slice(i + 1)) ctx.clip(hole, 'evenodd');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.lineWidth = brush.width * SCALE;
    if (paintId === 'eraser') ctx.globalCompositeOperation = 'destination-out';
    else ctx.strokeStyle = crayon(ctx, paintOf(paintId)!.hex);
    stroke.current = { pointer: e.pointerId, x, y, midX: x, midY: y };
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 0.1, y);
    ctx.stroke();

    const { part } = shapes[i];
    const { en, vi } = picture.parts[part];
    setNote(`${en} · ${vi}`);
    if (lastPart.current !== part) speech.speak(`${en}.`);
    lastPart.current = part;
  };

  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    const s = stroke.current;
    if (!s || s.pointer !== e.pointerId) return;
    const ctx = canvas.current!.getContext('2d')!;
    const events = e.nativeEvent.getCoalescedEvents?.() ?? [];
    for (const ev of events.length ? events : [e]) {
      const { x, y } = pointAt(ev);
      const midX = (s.x + x) / 2;
      const midY = (s.y + y) / 2;
      ctx.beginPath();
      ctx.moveTo(s.midX, s.midY);
      ctx.quadraticCurveTo(s.x, s.y, midX, midY);
      ctx.stroke();
      Object.assign(s, { x, y, midX, midY });
    }
  };

  const end = (e: PointerEvent<HTMLCanvasElement>) => {
    const s = stroke.current;
    if (!s || s.pointer !== e.pointerId) return;
    const ctx = canvas.current!.getContext('2d')!;
    ctx.beginPath();
    ctx.moveTo(s.midX, s.midY);
    ctx.lineTo(s.x, s.y);
    ctx.stroke();
    ctx.restore();
    stroke.current = null;
    dirty.current = true;
  };

  const redraw = (from?: HTMLCanvasElement) => {
    const ctx = canvas.current!.getContext('2d')!;
    ctx.clearRect(0, 0, SIZE, SIZE);
    if (from) ctx.drawImage(from, 0, 0);
    dirty.current = true;
  };

  const finish = () => {
    const done = coverage(canvas.current!);
    if (done < ENOUGH) {
      sfx('click');
      setNote(`Bé tô được ${Math.round(done * 100)}% rồi, tô thêm chút nữa nhé!`);
      return;
    }
    void save();
    const stars = onDone();
    setNote(stars ? `Tranh đẹp quá! Bé được thưởng ${stars} ⭐` : 'Tranh đẹp quá! 🎉');
    sfx('win');
    bigCelebration();
    speech.speak('Great job!');
  };

  return (
    <main className="mx-auto max-w-xl px-3 py-3">
      <div className="mb-2 flex items-center gap-2">
        <button type="button" aria-label="Chọn tranh khác" className={roundButton} onClick={() => void save().then(onBack)}>
          <ArrowLeft size={26} strokeWidth={2.8} />
        </button>
        <h1 className="min-w-0 flex-1 text-xl font-extrabold leading-tight text-slate-800">
          {picture.en}
          <span className="block text-sm font-bold text-slate-500">{picture.vi}</span>
        </h1>
        <button type="button" aria-label="Quay lại một bước" disabled={!past.length} className={roundButton}
          onClick={() => {
            sfx('click');
            redraw(past[past.length - 1]);
            setPast(past.slice(0, -1));
          }}>
          <Undo2 size={22} />
        </button>
        <button type="button" aria-label="Tô lại từ đầu" className={roundButton}
          onClick={() => {
            sfx('click');
            setPast((h) => [...h.slice(1 - MAX_UNDO), copyOf(canvas.current!)]);
            redraw();
          }}>
          <RotateCcw size={22} />
        </button>
        <button type="button" aria-label="Lưu ảnh về máy" className={roundButton}
          onClick={() => {
            sfx('click');
            void savePicture(svg.current!, `${picture.id}.png`, canvas.current!).catch(() => setNote('Máy này không lưu được ảnh.'));
          }}>
          <Download size={22} />
        </button>
      </div>

      <div className="relative isolate mx-auto aspect-square w-full max-w-[50dvh] overflow-hidden rounded-3xl border-4 border-white bg-white">
        <ColoringCanvas svgRef={svg} picture={picture} fills={{}} className="absolute inset-0 h-full w-full" />
        <canvas
          ref={canvas}
          width={SIZE}
          height={SIZE}
          aria-label={`Giấy tô: ${picture.vi}`}
          className="absolute inset-0 h-full w-full cursor-crosshair touch-none select-none mix-blend-multiply"
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
        />
      </div>

      <p role="status" className="my-1.5 min-h-[24px] text-center text-base font-extrabold text-slate-700">{note}</p>

      <div className="mb-2 flex gap-2">
        {BRUSHES.map((b) => (
          <button
            key={b.id}
            type="button"
            aria-label={b.label}
            aria-pressed={brush.id === b.id}
            onClick={() => setBrush(b)}
            className={`grid h-12 flex-1 place-items-center rounded-2xl border-2 ${brush.id === b.id ? 'border-slate-800 bg-amber-100' : 'border-slate-200 bg-white'}`}
          >
            <span className="rounded-full border border-slate-400" style={{ width: b.dot, height: b.dot, background: paintOf(paintId)?.hex ?? '#fff' }} />
          </button>
        ))}
        <button type="button" onClick={finish} className="flex h-12 flex-[2] items-center justify-center gap-1.5 rounded-2xl border-b-4 border-lime-600 bg-lime-400 text-base font-extrabold text-lime-950 active:translate-y-1 active:border-b-0">
          <Check size={22} strokeWidth={3} /> Xong rồi
        </button>
      </div>

      <PaintPalette
        value={paintId}
        onPick={(c) => {
          setPaintId(c.id);
          setNote(`${c.en} · ${c.vi}`);
          speech.speak(`${c.en}.`);
        }}
        onEraser={() => {
          setPaintId('eraser');
          setNote('Cục tẩy: rê lên chỗ muốn xoá');
        }}
      />
    </main>
  );
}
