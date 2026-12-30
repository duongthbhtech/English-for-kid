import { useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { dropTargetAt } from '../arcade/DragPiece';

const START = 8;

/** Một cầu thủ kéo thả được. Nhích dưới 8px thì tính là bấm. */
export function DragShirt({ id, label, lit, onTap, onOver, onDrop, children }: {
  id: string;
  label: string;
  /** Đang được chọn, hoặc có người khác đang kéo tới đây. */
  lit: boolean;
  onTap: () => void;
  onOver: (target: string | null) => void;
  onDrop: (from: string, to: string) => void;
  children: ReactNode;
}) {
  const from = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const [move, setMove] = useState<{ x: number; y: number } | null>(null);

  const stop = () => {
    from.current = null;
    setMove(null);
    onOver(null);
  };
  return (
    <button
      type="button"
      data-drop={id}
      data-dragging={move ? '' : undefined}
      aria-label={label}
      aria-pressed={lit}
      onPointerDown={(e: PointerEvent<HTMLButtonElement>) => {
        dragged.current = false;
        if (!e.isPrimary || e.button !== 0) return;
        from.current = { x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!from.current || !e.isPrimary) return;
        const to = { x: e.clientX - from.current.x, y: e.clientY - from.current.y };
        if (!dragged.current && Math.hypot(to.x, to.y) < START) return;
        dragged.current = true;
        setMove(to);
        onOver(dropTargetAt(e.clientX, e.clientY, id));
      }}
      onPointerUp={(e) => {
        if (!from.current || !e.isPrimary) return;
        const target = dragged.current ? dropTargetAt(e.clientX, e.clientY, id) : null;
        stop();
        if (target) onDrop(id, target);
      }}
      onPointerCancel={stop}
      onClick={() => {
        // Kéo xong trình duyệt vẫn bắn thêm một cú click.
        if (!dragged.current) onTap();
        dragged.current = false;
      }}
      style={move ? { transform: `translate(${move.x}px, ${move.y}px) scale(1.15)` } : undefined}
      className={`relative grid w-full cursor-grab touch-none select-none justify-items-center rounded-xl py-0.5 [-webkit-touch-callout:none] ${move ? 'z-30 opacity-90' : ''} ${lit ? 'bg-amber-300' : ''}`}
    >
      {children}
    </button>
  );
}
