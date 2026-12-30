import { useId } from 'react';
import type { Club } from '../../data/football';

const INK = '#1e293b';
const BODY = 'M14 7 L22 4 C24 9 32 9 34 4 L42 7 L52 19 L43 26 L41 22 V52 H15 V22 L13 26 L4 19 Z';

/** Màu của đội bé luôn giữ nguyên; đội bạn trùng màu thì mặc áo sân khách. */
export function awayColor(mine: Club, other: Club): string {
  const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const far = (a: string, b: string) => rgb(a).reduce((n, x, i) => n + Math.abs(x - rgb(b)[i]), 0) > 170;
  return [other.color, other.color2, '#262626', '#facc15'].find((c) => far(c, mine.color))!;
}

export function Shirt({ club, label, className = 'h-12 w-12' }: { club: Club; label?: string | number; className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 56 56" aria-hidden className={className}>
      <clipPath id={id}><path d={BODY} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width={56} height={56} fill={club.color} />
        {club.kit === 'stripes' && [17, 26, 35].map((x) => <rect key={x} x={x} width={4.5} height={56} fill={club.color2} />)}
        {club.kit === 'sleeves' && <path d="M0 0 H14 V26 H0 Z M42 0 H56 V26 H42 Z" fill={club.color2} />}
        <path d="M20 3 C23 11 33 11 36 3 Z" fill={club.color2} />
      </g>
      <path d={BODY} fill="none" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      {label !== undefined && (
        <text x={28} y={40} textAnchor="middle" fontSize={19} fontWeight={900} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{label}</text>
      )}
    </svg>
  );
}

/** Huy hiệu tự vẽ (khiên + ba chữ cái), không mô phỏng huy hiệu thật. */
export function Badge({ club, className = 'h-14 w-14' }: { club: Club; className?: string }) {
  return (
    <svg viewBox="0 0 60 64" aria-hidden className={`shrink-0 ${className}`}>
      <path d="M30 3 L55 10 V32 C55 48 43 57 30 61 C17 57 5 48 5 32 V10 Z" fill={club.color} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M8.5 24 H51.5 V40 H9.8 C8.8 37 8.5 35 8.5 32 Z" fill="#fff" />
      <text x={30} y={38} textAnchor="middle" fontSize={16} fontWeight={900} fill={INK}>{club.id}</text>
      <circle cx={30} cy={15} r={4.5} fill={club.color2} stroke={INK} strokeWidth={1.6} />
    </svg>
  );
}
