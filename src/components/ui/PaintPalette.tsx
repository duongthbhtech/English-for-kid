import { Eraser } from 'lucide-react';
import { PAINTS, type PaintColor } from '../../data/coloring';

/** Hộp màu và cục tẩy. `value` là id màu hoặc 'eraser'. */
export function PaintPalette({ value, onPick, onEraser }: {
  value: string;
  onPick: (paint: PaintColor) => void;
  /** Không có thì khoá cục tẩy. */
  onEraser?: () => void;
}) {
  return (
    <div className="grid grid-cols-8 gap-1.5 rounded-3xl bg-white p-2">
      {PAINTS.map((c) => (
        <button
          key={c.id}
          type="button"
          aria-label={`${c.en} · ${c.vi}`}
          aria-pressed={value === c.id}
          onClick={() => onPick(c)}
          className={`h-11 rounded-xl border-2 ${value === c.id ? 'scale-105 border-slate-800 ring-2 ring-slate-800' : 'border-slate-300'}`}
          style={{ background: c.hex }}
        />
      ))}
      <button
        type="button"
        aria-label="Cục tẩy"
        aria-pressed={value === 'eraser'}
        disabled={!onEraser}
        onClick={onEraser}
        className={`grid h-11 place-items-center rounded-xl border-2 bg-slate-50 text-slate-600 disabled:opacity-30 ${value === 'eraser' ? 'border-slate-800 ring-2 ring-slate-800' : 'border-slate-300'}`}
      >
        <Eraser size={20} />
      </button>
    </div>
  );
}
