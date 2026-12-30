import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { dropTargetAt } from '../arcade/DragPiece';

const START = 8;
/** Kéo tới sát mép thì trang tự cuộn: mép trên tính cả thanh đầu trang luôn nổi. */
const EDGE = { top: 130, bottom: 60 };
const edgeSpeed = (y: number) => {
  const below = y - (window.innerHeight - EDGE.bottom);
  if (y < EDGE.top) return -Math.min(9, 2 + (EDGE.top - y) / 8);
  return below > 0 ? Math.min(9, 2 + below / 6) : 0;
};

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
  /** Điểm bắt đầu tính theo trang (không theo màn hình), để cuộn trang mà người vẫn nằm dưới ngón tay. */
  const from = useRef<{ x: number; y: number; maxScroll: number } | null>(null);
  const finger = useRef({ x: 0, y: 0 });
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const dragged = useRef(false);
  const [move, setMove] = useState<{ x: number; y: number } | null>(null);

  const follow = () => {
    if (!from.current) return;
    const { x, y } = finger.current;
    setMove({ x: x - from.current.x, y: y + window.scrollY - from.current.y });
    onOver(dropTargetAt(x, y, id));
  };
  const autoScroll = () => {
    if (!from.current) return;
    const speed = edgeSpeed(finger.current.y);
    // Người đang kéo làm trang dài thêm, nên chặn ở độ dài lúc bắt đầu.
    const top = Math.min(from.current.maxScroll, Math.max(0, window.scrollY + speed));
    if (speed && Math.abs(top - window.scrollY) >= 1) {
      window.scrollTo(0, top);
      follow();
    }
    frame.current = requestAnimationFrame(autoScroll);
  };
  const stop = () => {
    cancelAnimationFrame(frame.current);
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
        from.current = { x: e.clientX, y: e.clientY + window.scrollY, maxScroll: document.documentElement.scrollHeight - window.innerHeight };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!from.current || !e.isPrimary) return;
        finger.current = { x: e.clientX, y: e.clientY };
        if (!dragged.current) {
          if (Math.hypot(e.clientX - from.current.x, e.clientY + window.scrollY - from.current.y) < START) return;
          dragged.current = true;
          frame.current = requestAnimationFrame(autoScroll);
        }
        follow();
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
