import { useId, type ReactNode } from 'react';
import type { Club, Player } from '../../data/football';

/**
 * Cầu thủ kiểu chibi: đầu to, mắt long lanh, thân nhỏ. Tự vẽ bằng SVG, chỉ gợi theo màu da, kiểu tóc và râu
 * chứ không phải chân dung. `look` gồm bốn ký tự: da (1–5), kiểu tóc, màu tóc, râu.
 */
const INK = '#2b1b17';
const SKIN: Record<string, [string, string]> = {
  1: ['#ffe0c7', '#f6b79a'],
  2: ['#f7cda6', '#e79f79'],
  3: ['#dba878', '#c27f55'],
  4: ['#a9714a', '#8a5334'],
  5: ['#7a4c33', '#5d3524'],
};
const HAIR: Record<string, string> = { k: '#2a2024', n: '#6d4427', y: '#f3c74e', r: '#c9602b', t: '#a9794b', w: '#f4efe2' };

/** Phần tóc sau đầu (vẽ trước mặt) và phần tóc trước trán (vẽ sau mặt). Khung đầu: tâm 60,54, rộng 78. */
const STYLE: Record<string, { back?: string; front: string; curls?: boolean }> = {
  // ngắn gọn
  s: { front: 'M21 50 C18 20 40 8 60 8 C80 8 102 20 99 50 C95 42 92 37 86 34 C78 38 70 32 60 33 C50 32 42 38 34 34 C28 37 25 42 21 50 Z' },
  // ngắn, nhiều lọn dựng
  z: { front: 'M21 51 C17 36 20 26 27 20 C23 17 22 12 25 8 C31 12 36 11 39 9 C39 4 43 0 48 -1 C50 5 55 6 59 5 C62 -1 69 -4 75 -3 C73 3 78 7 82 6 C87 3 93 4 96 8 C92 11 92 16 94 19 C101 27 103 38 99 51 C97 44 94 39 90 36 C88 41 83 44 78 44 C79 39 77 36 74 33 C71 40 64 44 57 44 C58 39 56 36 53 33 C49 40 43 43 36 43 C37 39 36 37 34 35 C28 39 24 44 21 51 Z' },
  // cạo sát
  b: { front: 'M22 46 C22 20 42 11 60 11 C78 11 98 20 98 46 C90 30 76 26 60 26 C44 26 30 30 22 46 Z' },
  // hai bên cắt sát, trên để dày
  w: { front: 'M24 42 C22 34 26 26 31 23 C28 10 46 3 61 5 C79 3 93 11 89 23 C94 26 98 34 96 42 C91 36 86 33 80 34 C74 29 66 34 60 31 C52 35 46 29 40 34 C34 33 29 36 24 42 Z' },
  // chải rẽ ngôi
  p: { front: 'M20 54 C13 24 34 7 58 7 C86 4 106 24 100 54 C98 47 95 41 91 38 C89 42 86 44 82 45 C82 41 81 38 78 36 C64 38 50 33 42 20 C41 32 32 39 27 42 C23 46 21 50 20 54 Z' },
  // vuốt ngược
  q: { front: 'M21 50 C17 30 24 20 32 17 C36 3 58 -1 74 3 C90 5 100 18 99 32 C100 40 100 45 99 50 C96 41 91 36 85 33 C72 29 52 30 36 33 C29 36 24 42 21 50 Z' },
  // bồng, nhiều lọn
  f: {
    back: 'M14 58 C6 52 10 44 13 42 C5 36 10 26 17 26 C14 14 28 8 35 11 C42 0 58 1 64 6 C74 -2 90 4 92 13 C104 13 109 25 105 32 C114 38 111 48 107 50 C112 58 106 66 100 68 L20 68 C13 66 11 62 14 58 Z',
    front: 'M20 56 C14 34 28 14 60 14 C92 14 106 34 100 56 C96 52 93 46 91 40 C88 46 84 48 79 49 C79 43 77 39 73 36 C71 43 65 48 58 50 C59 44 57 39 54 36 C50 43 43 47 36 48 C37 44 36 41 34 38 C28 43 23 49 20 56 Z',
  },
  // xoăn
  c: { back: 'M18 54 C10 28 30 6 60 6 C90 6 110 28 102 54 Z', front: 'M22 46 C22 22 40 14 60 14 C80 14 98 22 98 46 C92 36 78 31 60 31 C42 31 28 36 22 46 Z', curls: true },
  // dài
  l: {
    back: 'M16 50 C10 22 34 5 60 5 C86 5 110 22 104 50 C106 70 106 84 98 92 L84 88 H36 L22 92 C14 84 14 70 16 50 Z',
    front: 'M20 60 C14 30 34 10 60 10 C86 10 106 30 100 60 C98 46 88 32 62 22 C36 30 23 46 20 60 Z',
  },
  // búi
  u: { back: 'M60 -6 C76 -8 82 8 72 15 H48 C38 8 44 -8 60 -6 Z', front: 'M21 50 C18 22 38 9 60 9 C82 9 102 22 99 50 C95 40 88 30 76 26 C66 23 54 23 44 26 C32 30 25 40 21 50 Z' },
  // tết
  d: {
    back: 'M17 46 C14 20 38 6 60 6 C82 6 106 20 103 46 L106 72 C104 78 98 78 96 72 H24 C22 78 16 78 14 72 Z',
    front: 'M21 48 C16 22 38 8 60 8 C82 8 104 22 99 48 C96 42 94 38 91 35 L88 47 L82 33 L77 43 L71 30 L66 40 L60 29 L54 40 L49 30 L43 43 L38 33 L32 47 L29 35 C26 38 23 43 21 48 Z',
  },
};
const CURLS = [[24, 38], [27, 25], [37, 15], [49, 9], [62, 8], [75, 11], [87, 18], [95, 29], [97, 41], [36, 28], [49, 23], [62, 22], [75, 24], [86, 32]];

function Eye({ x, tint }: { x: number; tint: string }) {
  return (
    <g>
      <ellipse cx={x} cy={57} rx={8.2} ry={10} fill="#fff" />
      <ellipse cx={x} cy={58.5} rx={6.6} ry={8.4} fill={tint} />
      <ellipse cx={x} cy={58} rx={4.2} ry={5.8} fill={INK} />
      <circle cx={x - 2.4} cy={54.4} r={2.7} fill="#fff" />
      <circle cx={x + 2.6} cy={62} r={1.4} fill="#fff" />
      <path d={`M${x - 9.4} 53 C${x - 7} 45 ${x + 7} 45 ${x + 9.4} 53`} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

function Head({ look }: { look: string }) {
  const [skinCode, style, color, beard] = look;
  const [skin, shade] = SKIN[skinCode] ?? SKIN[2];
  const hair = HAIR[color] ?? HAIR.k;
  // Tóc thẳng cắt ngắn thì dựng thành lọn, tóc xoăn cắt ngắn thì gọn sát đầu.
  const st = STYLE[style === 's' && skinCode <= '3' ? 'z' : style] ?? STYLE.s;
  const shine = color === 'k' ? '#5b4a52' : '#ffffff';
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {st.back && <path d={st.back} fill={hair} stroke={INK} strokeWidth={3} />}
      <g fill={skin} stroke={INK} strokeWidth={3}>
        <ellipse cx={21} cy={60} rx={7} ry={9} />
        <ellipse cx={99} cy={60} rx={7} ry={9} />
        <path d="M60 14 C86 14 99 32 99 54 C99 78 82 92 60 92 C38 92 21 78 21 54 C21 32 34 14 60 14 Z" />
      </g>
      {beard === 'b' && <path d="M22.5 60 C25 80 40 90.5 60 90.5 C80 90.5 95 80 97.5 60 C92 68 88 72 80 73 C74 68 66 70 60 70 C54 70 46 68 40 73 C32 72 28 68 22.5 60 Z" fill={hair} />}
      {beard === 's' && <path d="M27 71 C33 84 45 90.5 60 90.5 C75 90.5 87 84 93 71 C84 80 76 77 60 77 C44 77 36 80 27 71 Z" fill={hair} opacity={0.2} />}
      <g fill={skinCode >= '4' ? '#d9665a' : '#ff8f8f'} opacity={0.45}>
        <ellipse cx={33} cy={71} rx={6} ry={3.6} />
        <ellipse cx={87} cy={71} rx={6} ry={3.6} />
      </g>
      <Eye x={43} tint={color === 'y' && skinCode === '1' ? '#4f8fd0' : '#7a4a2b'} />
      <Eye x={77} tint={color === 'y' && skinCode === '1' ? '#4f8fd0' : '#7a4a2b'} />
      <path d="M58.5 67 Q60 69 61.5 67" fill="none" stroke={shade} strokeWidth={2.4} />
      <path d="M50 75 Q60 84 70 75 Z" fill="#fff" stroke={INK} strokeWidth={2.4} />
      <path d={st.front} fill={hair} stroke={INK} strokeWidth={3} />
      {st.curls && CURLS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={7.5} fill={hair} stroke={INK} strokeWidth={1.8} />)}
      <path d="M36 21 C42 16 48 14 55 13.5" fill="none" stroke={shine} strokeWidth={3} opacity={color === 'k' ? 0.9 : 0.5} />
      <path d="M34 43 Q42 38.5 50 42 M70 42 Q78 38.5 86 43" fill="none" stroke={color === 'k' || skinCode >= '4' ? INK : '#5a3a22'} strokeWidth={3.2} />
    </g>
  );
}

/** Áo của đội trong một khuôn cho trước. */
function Kit({ club, shape, children }: { club: Club; shape: string; children?: ReactNode }) {
  const id = useId();
  return (
    <g>
      <clipPath id={id}><path d={shape} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect y={80} width={120} height={90} fill={club.color} />
        {club.kit === 'stripes' && [33, 46, 59, 72, 85].map((x) => <rect key={x} x={x - 3} y={80} width={6} height={90} fill={club.color2} />)}
        {children}
      </g>
      <path d={shape} fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
}

/** Mặt và vai, dùng trong danh sách và trên sân. */
export function ChibiFace({ player, club, className = 'h-12 w-12' }: { player: Player; club: Club; className?: string }) {
  return (
    <svg viewBox="-2 -9 124 124" aria-hidden data-chibi={player.id} className={`shrink-0 ${className}`}>
      <Kit club={club} shape="M22 118 C22 100 36 92 48 90 H72 C84 92 98 100 98 118 Z">
        {club.kit === 'sleeves' && <path d="M10 80 H33 V120 H10 Z M87 80 H110 V120 H87 Z" fill={club.color2} />}
        <path d="M46 86 L60 103 L74 86 Z" fill={club.color2} />
      </Kit>
      <Head look={player.look} />
    </svg>
  );
}

/** Cả người với quả bóng dưới chân. Thủ môn đeo găng. */
export function ChibiPlayer({ player, club, number, className = 'h-48' }: { player: Player; club: Club; number?: number; className?: string }) {
  const [skin] = SKIN[player.look[0]] ?? SKIN[2];
  const shorts = club.kit === 'plain' && club.color2 !== '#ffffff' ? club.color2 : club.color === '#f8fafc' ? '#1f2a44' : '#ffffff';
  const sleeve = club.kit === 'sleeves' ? club.color2 : club.color;
  const hand = player.pos === 'GK' ? '#fbbf24' : skin;
  return (
    <svg viewBox="-6 -9 132 206" role="img" aria-label={`Hình ${player.name}`} className={className}>
      <ellipse cx={62} cy={190} rx={46} ry={5} fill="#000" opacity={0.12} />
      <g strokeLinejoin="round" strokeLinecap="round" stroke={INK}>
        {/* chân */}
        <path d="M49 146 L38 163 M71 146 L77 172" strokeWidth={15} />
        <path d="M49 146 L38 163 M71 146 L77 172" stroke={skin} strokeWidth={9.5} />
        <path d="M43 156 L36 167 M75 162 L77.5 177" strokeWidth={16} />
        <path d="M43 156 L36 167 M75 162 L77.5 177" stroke={club.color} strokeWidth={10.5} />
        <path d="M27 166 C32 162 44 166 45 173 C45 179 24 178 22 173 C21 170 24 168 27 166 Z M71 177 C76 173 86 176 93 182 C97 187 92 190 84 190 H73 C68 189 68 181 71 177 Z" fill="#ff7a3d" strokeWidth={2.8} />
        {/* tay */}
        <path d="M42 102 L25 124 M78 102 L97 121" strokeWidth={15} />
        <path d="M42 102 L25 124 M78 102 L97 121" stroke={skin} strokeWidth={9.5} />
        <path d="M43 101 L34 113 M77 101 L87 112" strokeWidth={18} />
        <path d="M43 101 L34 113 M77 101 L87 112" stroke={sleeve} strokeWidth={12.5} />
        <circle cx={24} cy={126} r={player.pos === 'GK' ? 8.5 : 6.5} fill={hand} strokeWidth={2.8} />
        <circle cx={98} cy={123} r={player.pos === 'GK' ? 8.5 : 6.5} fill={hand} strokeWidth={2.8} />
        <path d="M40 130 H80 L84 152 L63 154 L60 145 L56 154 L36 151 Z" fill={shorts} strokeWidth={3} />
      </g>
      <Kit club={club} shape="M42 92 H78 C82 104 81 120 82 136 H38 C39 120 38 104 42 92 Z">
        <path d="M46 86 L60 102 L74 86 Z" fill={club.color2} />
      </Kit>
      {number !== undefined && (
        <text x={60} y={127} textAnchor="middle" fontSize={20} fontWeight={900} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{number}</text>
      )}
      <Head look={player.look} />
      <g strokeLinejoin="round" stroke={INK}>
        <circle cx={22} cy={179} r={12} fill="#fff" strokeWidth={2.8} />
        <path d="M22 173 L28 177.5 L25.6 184 H18.4 L16 177.5 Z" fill={INK} strokeWidth={1} />
        <path d="M22 173 V167.5 M28 177.5 L33.4 175.5 M25.6 184 L29 188.6 M18.4 184 L15 188.6 M16 177.5 L10.6 175.5" strokeWidth={1.8} />
      </g>
    </svg>
  );
}

/** Thủ môn trong khung thành: đứng thủ thế, hoặc vươn hai tay khi bay người. Vẽ trong khung 120 × 190, chân ở y = 184. */
export function ChibiKeeper({ player, club, diving }: { player: Player; club: Club; diving: boolean }) {
  const [skin] = SKIN[player.look[0]] ?? SKIN[2];
  const sleeve = club.kit === 'sleeves' ? club.color2 : club.color;
  const arms = diving ? 'M44 104 L16 84 L6 34 M76 104 L104 84 L114 34' : 'M44 104 L18 118 L-2 96 M76 104 L102 118 L122 96';
  const hands = diving ? [[5, 26], [115, 26]] : [[-6, 90], [126, 90]];
  return (
    <g strokeLinejoin="round" strokeLinecap="round" stroke={INK} data-chibi={player.id}>
      <path d="M50 146 L38 172 M70 146 L82 172" strokeWidth={16} fill="none" />
      <path d="M50 146 L38 172 M70 146 L82 172" stroke={skin} strokeWidth={10.5} fill="none" />
      <path d="M43 162 L38 173 M77 162 L82 173" strokeWidth={17} fill="none" />
      <path d="M43 162 L38 173 M77 162 L82 173" stroke={club.color} strokeWidth={11.5} fill="none" />
      <path d="M44 174 C48 180 46 186 40 186 H24 C20 180 28 174 34 173 Z M76 174 C72 180 74 186 80 186 H96 C100 180 92 174 86 173 Z" fill="#ff7a3d" strokeWidth={2.8} />
      <path d={arms} strokeWidth={18} fill="none" />
      <path d={arms} stroke={sleeve} strokeWidth={12.5} fill="none" />
      <path d="M40 130 H80 L84 152 L63 154 L60 145 L56 154 L36 151 Z" fill="#1f2a44" strokeWidth={3} />
      <g stroke="none">
        <Kit club={club} shape="M42 92 H78 C82 104 81 120 82 136 H38 C39 120 38 104 42 92 Z">
          <path d="M46 86 L60 102 L74 86 Z" fill={club.color2} />
        </Kit>
        <Head look={player.look} />
      </g>
      {hands.map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-10 9 V-4 C-10 -9 -5 -9 -5 -5 C-5 -13 1 -13 1 -6 C2 -12 7 -11 7 -5 C10 -7 12 -4 11 0 L8 10 Z" fill="#fbbf24" strokeWidth={2.8} />
        </g>
      ))}
    </g>
  );
}

/** Người sút nhìn từ phía sau, cùng khung với thủ môn. */
export function ChibiBack({ player, club, number }: { player: Player; club: Club; number: number }) {
  const [skinCode, style, color] = player.look;
  const [skin] = SKIN[skinCode] ?? SKIN[2];
  const hair = HAIR[color] ?? HAIR.k;
  const st = STYLE[style] ?? STYLE.s;
  const sleeve = club.kit === 'sleeves' ? club.color2 : club.color;
  return (
    <g strokeLinejoin="round" strokeLinecap="round" stroke={INK} data-chibi={player.id}>
      <path d="M50 146 L46 172 M70 146 L78 170" strokeWidth={16} fill="none" />
      <path d="M50 146 L46 172 M70 146 L78 170" stroke={skin} strokeWidth={10.5} fill="none" />
      <path d="M48 160 L46 174 M74 158 L78 172" strokeWidth={17} fill="none" />
      <path d="M48 160 L46 174 M74 158 L78 172" stroke={club.color} strokeWidth={11.5} fill="none" />
      <path d="M36 176 H56 V186 H36 Z M69 174 H89 V184 H69 Z" fill="#ff7a3d" strokeWidth={2.8} />
      <path d="M42 102 L24 126 M78 102 L98 124" strokeWidth={15} fill="none" />
      <path d="M42 102 L24 126 M78 102 L98 124" stroke={skin} strokeWidth={9.5} fill="none" />
      <path d="M43 101 L33 114 M77 101 L88 113" strokeWidth={18} fill="none" />
      <path d="M43 101 L33 114 M77 101 L88 113" stroke={sleeve} strokeWidth={12.5} fill="none" />
      <path d="M40 130 H80 L84 152 L63 154 L60 145 L56 154 L36 151 Z" fill="#fff" strokeWidth={3} />
      <g stroke="none"><Kit club={club} shape="M42 90 H78 C82 104 81 120 82 136 H38 C39 120 38 104 42 90 Z" /></g>
      <text x={60} y={128} textAnchor="middle" fontSize={24} fontWeight={900} fill="#fff" strokeWidth={4} paintOrder="stroke">{number}</text>
      <g strokeWidth={3}>
        <ellipse cx={21} cy={60} rx={7} ry={9} fill={skin} />
        <ellipse cx={99} cy={60} rx={7} ry={9} fill={skin} />
        <path d="M60 14 C86 14 99 32 99 54 C99 78 82 92 60 92 C38 92 21 78 21 54 C21 32 34 14 60 14 Z" fill={skin} />
        <path d="M20 54 C16 24 36 8 60 8 C84 8 104 24 100 54 C99 66 93 76 84 81 C76 74 70 80 60 80 C50 80 44 74 36 81 C27 76 21 66 20 54 Z" fill={hair} />
        {st.back && <path d={st.back} fill={hair} />}
        {st.curls && CURLS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y + (y > 21 && x > 30 && x < 90 ? 22 : 0)} r={9} fill={hair} strokeWidth={1.8} />)}
      </g>
      <path d="M34 26 C42 18 50 16 58 15.5" fill="none" stroke={color === 'k' ? '#5b4a52' : '#fff'} strokeWidth={3} opacity={0.7} />
    </g>
  );
}
