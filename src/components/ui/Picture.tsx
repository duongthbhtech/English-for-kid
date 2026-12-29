import type { ReactElement } from 'react';

const INK = '#4a2c20';

/** Thú con: đầu to, thân bé xíu, ôm bình sữa — để không nhầm với cat / dog trưởng thành. */
function Baby({ fur, dark, light, children }: { fur: string; dark: string; light: string; children: ReactElement }) {
  return (
    <>
      <g stroke={INK} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round">
        <path d="M34 66 C28 82 30 93 40 94 H60 C70 93 72 82 66 66 Z" fill={fur} />
        <path d="M42 74 C40 86 44 92 50 92 C56 92 60 86 58 74 Z" fill={light} stroke="none" />
        <ellipse cx={38} cy={92} rx={8} ry={5} fill={light} />
        <ellipse cx={62} cy={92} rx={8} ry={5} fill={light} />
        {children}
      </g>
      <g fill={INK}>
        <ellipse cx={35} cy={46} rx={6.5} ry={8} />
        <ellipse cx={65} cy={46} rx={6.5} ry={8} />
        <path d="M46 54 H54 L50 58.5 Z" stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />
      </g>
      <g fill="#fff">
        <circle cx={37} cy={43} r={2.6} />
        <circle cx={67} cy={43} r={2.6} />
        <circle cx={33.5} cy={49.5} r={1.3} />
        <circle cx={63.5} cy={49.5} r={1.3} />
      </g>
      <path d="M50 58.5 V61 M50 61 C48 65 43 65 42 61.5 M50 61 C52 65 57 65 58 61.5" fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" />
      <g fill="#ff9aa8" opacity={0.75}>
        <ellipse cx={25} cy={57} rx={5} ry={3} />
        <ellipse cx={75} cy={57} rx={5} ry={3} />
      </g>
      {/* Bình sữa */}
      <g stroke={INK} strokeWidth={2.2} strokeLinejoin="round" transform="rotate(14 82 82)">
        <path d="M80 62 C80 57 86 57 86 62 L87 66 H79 Z" fill="#f6b48f" />
        <rect x={75.5} y={66} width={15} height={5} rx={2} fill="#4aa8e8" />
        <rect x={74} y={71} width={18} height={24} rx={5} fill="#fff" />
        <path d="M78 79 H83 M78 85 H83" fill="none" />
      </g>
      <ellipse cx={71} cy={82} rx={6} ry={4.5} fill={dark} stroke={INK} strokeWidth={2.2} />
    </>
  );
}

const kitten = (
  <Baby fur="#f9b355" dark="#f9b355" light="#fff1d8">
    <>
      <path d="M33 86 C16 90 14 76 21 74" fill="none" stroke={INK} strokeWidth={9} />
      <path d="M33 86 C16 90 14 76 21 74" fill="none" stroke="#f9b355" strokeWidth={4.6} />
      <path d="M17 34 L16 8 L38 18 Z M83 34 L84 8 L62 18 Z" fill="#f9b355" />
      <path d="M21 25 L21 15 L31 20 Z M79 25 L79 15 L69 20 Z" fill="#ffb3b8" stroke="none" />
      <path d="M50 14 C76 14 88 28 88 45 C88 62 73 70 50 70 C27 70 12 62 12 45 C12 28 24 14 50 14 Z" fill="#f9b355" />
      <path d="M50 51 C61 51 66 57 64 63 C61 69 39 69 36 63 C34 57 39 51 50 51 Z" fill="#fff1d8" stroke="none" />
      <path d="M42 16 V25 M50 15 V28 M58 16 V25" fill="none" stroke="#d9822b" strokeWidth={4} />
      <path d="M20 50 L6 47 M20 56 L7 59 M80 50 L94 47 M80 56 L93 59" fill="none" strokeWidth={1.6} />
    </>
  </Baby>
);

const puppy = (
  <Baby fur="#d99a5b" dark="#d99a5b" light="#fff3e2">
    <>
      <path d="M34 84 C24 84 19 78 21 71" fill="none" stroke={INK} strokeWidth={9} />
      <path d="M34 84 C24 84 19 78 21 71" fill="none" stroke="#d99a5b" strokeWidth={4.6} />
      <path d="M50 13 C75 13 86 28 86 45 C86 62 72 70 50 70 C28 70 14 62 14 45 C14 28 25 13 50 13 Z" fill="#d99a5b" />
      <path d="M50 14 C45 24 45 38 41 48 C33 54 35 69 50 69 C65 69 67 54 59 48 C55 38 55 24 50 14 Z" fill="#fff3e2" stroke="none" />
      <path d="M29 17 C12 14 4 28 6 44 C7 56 19 57 22 47 C24 38 23 28 29 17 Z" fill="#8a5530" />
      <path d="M71 17 C88 14 96 28 94 44 C93 56 81 57 78 47 C76 38 77 28 71 17 Z" fill="#8a5530" />
      <path d="M46 63 C46 70 54 70 54 63 Z" fill="#ff7f91" strokeWidth={1.8} />
    </>
  </Baby>
);

const calculator = (
  <g stroke="#1f2937" strokeWidth={3} strokeLinejoin="round">
    <rect x={20} y={6} width={60} height={88} rx={10} fill="#475569" />
    <rect x={28} y={15} width={44} height={19} rx={4} fill="#d3f0c4" />
    <text x={68} y={30} fontSize={16} fontWeight={800} fontFamily="monospace" textAnchor="end" fill="#1f2937" stroke="none">123</text>
    {['7', '8', '+', '4', '5', '−', '1', '2', '='].map((key, i) => {
      const x = 28 + (i % 3) * 15.5;
      const y = 41 + Math.floor(i / 3) * 16;
      return (
        <g key={key}>
          <rect x={x} y={y} width={13} height={13} rx={3} fill={i % 3 === 2 ? '#fb923c' : '#fff'} strokeWidth={1.6} />
          <text x={x + 6.5} y={y + 10.3} fontSize={10.5} fontWeight={800} textAnchor="middle" fill="#1f2937" stroke="none">{key}</text>
        </g>
      );
    })}
  </g>
);

/**
 * Những từ mà emoji không diễn tả được. Khoá là chuỗi emoji ghi trong topics, nên chỗ nào
 * chỉ hiện được chữ (lời giải của đề, ô nhập của bố mẹ) thì vẫn còn hình gần đúng.
 */
const DRAWN: Record<string, ReactElement> = { '🐱🍼': kitten, '🐶🍼': puppy, '🔢': calculator };

/** Hình của một từ vựng: hình vẽ riêng nếu có, không thì chính emoji đó. To nhỏ theo cỡ chữ. */
export function Picture({ emoji }: { emoji: string }) {
  const drawing = DRAWN[emoji];
  if (!drawing) return <>{emoji}</>;
  return (
    <svg viewBox="0 0 100 100" data-picture={emoji} aria-hidden className="inline-block h-[1.15em] w-[1.15em] align-[-0.2em]">
      {drawing}
    </svg>
  );
}
