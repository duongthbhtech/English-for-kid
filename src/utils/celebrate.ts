import confetti from 'canvas-confetti';

export function popConfetti(origin?: { x: number; y: number }) {
  confetti({
    particleCount: 45,
    spread: 60,
    startVelocity: 28,
    scalar: 0.9,
    ticks: 120,
    origin: origin ?? { x: 0.5, y: 0.5 },
  });
}

export function bigCelebration() {
  const base = { spread: 90, startVelocity: 45, ticks: 200, particleCount: 80 };
  confetti({ ...base, origin: { x: 0.2, y: 0.7 } });
  confetti({ ...base, origin: { x: 0.8, y: 0.7 } });
  confetti({ ...base, particleCount: 120, origin: { x: 0.5, y: 0.5 } });
}
