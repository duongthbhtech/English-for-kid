import type { Club } from '../../data/football';

const INK = '#1e293b';

/** Sân nhà: mỗi cấp thêm một tầng khán đài, rồi đèn và mái che. Cổ động viên đông dần theo cấp cổ động. */
export function Stadium({ club, level, fans }: { club: Club; level: number; fans: number }) {
  const tiers = Math.min(level, 4);
  return (
    <svg viewBox="0 0 360 190" role="img" aria-label={`Sân vận động cấp ${level}`} className="block w-full">
      <rect width={360} height={190} fill="#bae6fd" />
      <circle cx={318} cy={30} r={15} fill="#fde047" />
      <g fill="#fff"><ellipse cx={62} cy={26} rx={24} ry={8} /><ellipse cx={82} cy={21} rx={16} ry={8} /></g>
      {level >= 3 && [34, 326].map((x) => (
        <g key={x} stroke={INK} strokeWidth={2}>
          <path d={`M${x} 130 V30`} strokeWidth={4} />
          <rect x={x - 14} y={18} width={28} height={16} rx={3} fill="#fef9c3" />
          <path d={`M${x - 5} 18 V34 M${x + 5} 18 V34`} />
        </g>
      ))}
      {Array.from({ length: tiers }, (_, i) => tiers - 1 - i).map((i) => {
        const y = 104 - i * 17;
        const x = 62 - i * 9;
        const w = 360 - x * 2;
        return (
          <g key={i}>
            <path d={`M${x} ${y} H${x + w} L${x + w - 9} ${y + 19} H${x + 9} Z`} fill={i % 2 ? '#e2e8f0' : '#cbd5e1'} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
            {Array.from({ length: Math.floor((w - 24) / 11) }, (_, k) =>
              (k * 7 + i * 3) % 6 <= fans ? (
                <circle key={k} cx={x + 17 + k * 11} cy={y + 9 - ((k + i) % 2) * 2} r={4} fill={[club.color, club.color2, '#fbbf24'][(k + i) % 3]} stroke={INK} strokeWidth={0.9} />
              ) : null,
            )}
          </g>
        );
      })}
      {level >= 5 && (
        <g stroke={INK} strokeWidth={2.4} strokeLinejoin="round">
          <path d="M16 52 C90 14 270 14 344 52 L330 58 C262 30 98 30 30 58 Z" fill={club.color} />
        </g>
      )}
      {[120, 180, 240].slice(0, level >= 2 ? 3 : 1).map((x, i) => {
        const at = level >= 2 ? x : 180;
        const y = level >= 5 ? 26 : 102 - tiers * 17 + 17;
        return (
          <g key={i} stroke={INK} strokeWidth={2} strokeLinejoin="round">
            <path d={`M${at} ${y} V${y - 22}`} />
            <path d={`M${at} ${y - 22} L${at + 17} ${y - 17} L${at} ${y - 11} Z`} fill={i === 1 ? '#fbbf24' : club.color} />
          </g>
        );
      })}
      <path d="M44 121 H316 L352 190 H8 Z" fill="#22a35a" stroke={INK} strokeWidth={2} />
      <path d="M86 121 L62 190 H118 L128 121 Z M172 121 L170 190 H232 L214 121 Z M258 121 L288 190 H344 L300 121 Z" fill="#2bb768" />
      <g fill="none" stroke="#fff" strokeWidth={2.4}>
        <path d="M54 128 H306 L333 183 H27 Z M180 128 V183" />
        <ellipse cx={180} cy={154} rx={36} ry={12} />
      </g>
      <circle cx={180} cy={154} r={4} fill="#fff" stroke={INK} strokeWidth={1.5} />
    </svg>
  );
}
