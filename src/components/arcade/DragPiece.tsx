import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/** Chỗ thả (phần tử có data-drop) nằm dưới ngón tay, nới thêm một chút cho tay bé. */
export function dropTargetAt(x: number, y: number, skip?: string): string | null {
  const slack = 14;
  let best: { id: string; far: number } | null = null;
  for (const el of document.querySelectorAll<HTMLElement>('[data-drop]')) {
    if (el.dataset.drop === skip) continue;
    const r = el.getBoundingClientRect();
    if (x < r.left - slack || x > r.right + slack || y < r.top - slack || y > r.bottom + slack) continue;
    const far = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
    if (!best || far < best.far) best = { id: el.dataset.drop!, far };
  }
  return best?.id ?? null;
}

interface Props {
  label: string;
  picked: boolean;
  /** Cầm lên: bắt đầu kéo hoặc chạm. Chạm xong thì chạm tiếp vào chỗ thả cũng được. */
  onPick: () => void;
  onDrop: (target: string) => void;
  children: ReactNode;
}

export function DragPiece({ label, picked, onPick, onDrop, children }: Props) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      aria-pressed={picked}
      drag
      dragSnapToOrigin
      dragMomentum={false}
      whileDrag={{ scale: 1.2, zIndex: 30 }}
      onDragStart={onPick}
      onDragEnd={(_, info) => {
        const target = dropTargetAt(info.point.x - window.scrollX, info.point.y - window.scrollY);
        if (target) onDrop(target);
      }}
      onTap={onPick}
      className={`relative grid h-20 w-20 cursor-grab touch-none place-items-center rounded-3xl border-4 bg-white text-5xl leading-none ${picked ? 'border-amber-400' : 'border-white'}`}
    >
      {children}
    </motion.button>
  );
}
