/** Khung và mấy hình nhỏ dùng chung cho đồ trang trí. */
export const W = 360;
export const H = 300;
export const FLOOR = 210;

export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export const box = (x: number, y: number, w: number, h: number, r = 5) =>
  `M ${x + r} ${y} H ${x + w - r} Q ${x + w} ${y} ${x + w} ${y + r} V ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} H ${x + r} Q ${x} ${y + h} ${x} ${y + h - r} V ${y + r} Q ${x} ${y} ${x + r} ${y} z`;

export function Blossom({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={x} cy={y - r} r={r * 0.8} fill={color} transform={`rotate(${a} ${x} ${y})`} />)}
      <circle cx={x} cy={y} r={r * 0.7} fill="#ffd84d" />
    </g>
  );
}

export const starPath = (x: number, y: number, r: number, inner = 0.45) =>
  range(10).map((i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const k = i % 2 ? r * inner : r;
    return `${i ? 'L' : 'M'} ${(x + Math.cos(a) * k).toFixed(1)} ${(y + Math.sin(a) * k).toFixed(1)}`;
  }).join(' ') + ' z';

/** Lưới so le phủ kín tường. */
export const wallGrid = range(6).flatMap((r) => range(9).map((c) => [c * 45 + (r % 2 ? 22 : 0), r * 38 + 14] as const));

