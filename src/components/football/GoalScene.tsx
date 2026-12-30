const INK = '#1e293b';
export type Zone = 0 | 1 | 2;
export interface Shot { zone: Zone; keeper: Zone; result: 'goal' | 'save' | 'wide' }

const X = [80, 160, 240];

/** Khung thành nhìn từ chấm phạt đền. `shot` rỗng là đang chờ bé chọn hướng. */
export function GoalScene({ shot, shirt, gloves }: { shot: Shot | null; shirt: string; gloves: string }) {
  const lean = shot ? shot.keeper - 1 : 0;
  const ball = !shot
    ? { x: 160, y: 176, scale: 1 }
    : shot.result === 'wide'
      ? { x: shot.zone === 0 ? 14 : 306, y: 34, scale: 0.6 }
      : { x: X[shot.zone] + (shot.result === 'save' ? lean * 12 : 0), y: shot.zone === 1 ? 74 : 84, scale: 0.65 };
  return (
    <svg viewBox="0 0 320 196" aria-hidden className="block w-full rounded-3xl">
      <rect width={320} height={130} fill="#93c5fd" />
      {Array.from({ length: 66 }, (_, i) => (
        <circle key={i} cx={6 + (i % 22) * 15} cy={10 + Math.floor(i / 22) * 13} r={5.5} fill={['#f87171', '#fbbf24', '#f8fafc', '#60a5fa', '#34d399'][(i * 7) % 5]} opacity={0.75} />
      ))}
      <rect y={126} width={320} height={70} fill="#22a35a" />
      <path d="M0 146 H320 V160 H0 Z M0 176 H320 V196 H0 Z" fill="#2bb768" />
      <rect x={38} y={32} width={244} height={96} fill="#e0f2fe" opacity={0.75} />
      <path d={`${Array.from({ length: 17 }, (_, i) => `M${38 + i * 15.2} 32 V128`).join(' ')} ${Array.from({ length: 7 }, (_, i) => `M38 ${32 + i * 15} H282`).join(' ')}`} stroke="#94a3b8" strokeWidth={0.8} fill="none" />
      <path d="M38 130 V32 H282 V130" fill="none" stroke={INK} strokeWidth={9} />
      <path d="M38 130 V32 H282 V130" fill="none" stroke="#fff" strokeWidth={5.5} />

      <g style={{ transform: `translate(${X[1] + lean * 62}px, ${shot && lean === 0 ? 122 : 128}px) rotate(${lean * 62}deg)`, transition: shot ? 'transform 0.4s ease-out' : undefined }}>
        <g stroke={INK} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round">
          <path d="M-7 -22 L-9 -2 M7 -22 L9 -2" strokeWidth={9} />
          <path d="M-7 -22 L-9 -3 M7 -22 L9 -3" stroke="#fcd9b6" strokeWidth={5} />
          <path d={shot ? 'M-11 -44 L-19 -66 M11 -44 L19 -66' : 'M-12 -44 L-27 -40 M12 -44 L27 -40'} strokeWidth={10} />
          <path d={shot ? 'M-11 -44 L-19 -66 M11 -44 L19 -66' : 'M-12 -44 L-27 -40 M12 -44 L27 -40'} stroke={shirt} strokeWidth={6} />
          <path d="M-13 -50 H13 V-22 H-13 Z" fill={shirt} />
          <path d="M-13 -27 H13 V-17 H-13 Z" fill={INK} />
          <circle cx={0} cy={-62} r={12} fill="#fcd9b6" />
          <path d="M-12 -63 C-12 -80 12 -80 12 -63 C6 -69 -6 -69 -12 -63 Z" fill="#6b3f22" />
          {shot ? <g fill={gloves}><circle cx={-20} cy={-69} r={6} /><circle cx={20} cy={-69} r={6} /></g> : <g fill={gloves}><circle cx={-30} cy={-39} r={6} /><circle cx={30} cy={-39} r={6} /></g>}
        </g>
        <g fill={INK}><circle cx={-4} cy={-61} r={1.8} /><circle cx={4} cy={-61} r={1.8} /></g>
        <path d="M-3 -56 Q0 -53 3 -56" fill="none" stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
      </g>

      <g data-testid="shot" data-result={shot?.result} style={{ transform: `translate(${ball.x}px, ${ball.y}px) scale(${ball.scale})`, transition: shot ? 'transform 0.45s ease-out' : undefined }}>
        <circle r={13} fill="#fff" stroke={INK} strokeWidth={2.4} />
        <path d="M0 -6 L6 -1.5 L3.6 5 H-3.6 L-6 -1.5 Z" fill={INK} />
        <path d="M0 -6 V-12 M6 -1.5 L11.6 -4 M3.6 5 L7 10 M-3.6 5 L-7 10 M-6 -1.5 L-11.6 -4" stroke={INK} strokeWidth={1.8} />
      </g>
    </svg>
  );
}
