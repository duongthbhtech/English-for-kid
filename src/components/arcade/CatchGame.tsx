import { useEffect, useRef, useState } from 'react';
import { CATCH_WORDS, catchLine, starsForMistakes, vocab } from '../../data/arcade';
import { speciesOf, stageOf } from '../../data/pet';
import type { SkillLevel, VocabItem } from '../../types';
import { popConfetti } from '../../utils/celebrate';
import { mood } from '../../utils/petLogic';
import { outfitOf } from '../../utils/petWearing';
import { article, shuffle } from '../games/types';
import { PetAvatar } from '../pet/PetAvatar';
import { GameFrame } from '../ui/GameFrame';
import { SpeakerButton } from '../ui/SpeakerButton';
import type { ArcadeGameProps } from './types';

const GOAL = 10;
const PER_TARGET = 2;
const ITEM = 56;
/** Giây để một món rơi hết màn. */
const FALL: Record<SkillLevel, number> = { level1: 5.5, level2: 4.5, level3: 3.7 };

interface Falling {
  key: number;
  item: VocabItem;
  x: number;
  y: number;
}

export function CatchGame({ level, speech, sfx, pet, onExit, onComplete }: ArcadeGameProps) {
  const { speak, speakThen } = speech;
  const [targets] = useState(() => shuffle(CATCH_WORDS[level]).slice(0, GOAL / PER_TARGET).map(vocab));
  const [count, setCount] = useState(0);
  const [falling, setFalling] = useState<Falling[]>([]);
  const target = targets[Math.min(targets.length - 1, Math.floor(count / PER_TARGET))];

  const fieldRef = useRef<HTMLDivElement>(null);
  const petRef = useRef<HTMLDivElement>(null);
  const petX = useRef(0.5);
  const nodes = useRef(new Map<number, HTMLElement>());
  // Vòng lặp chỉ dựng một lần nên đọc props mới nhất qua ref.
  const live = useRef({ sfx, speak, speakThen, onComplete });
  live.current = { sfx, speak, speakThen, onComplete };

  useEffect(() => {
    const t = setTimeout(() => live.current.speak(catchLine(targets[0].word)), 400);
    return () => clearTimeout(t);
  }, [targets]);

  useEffect(() => {
    const words = CATCH_WORDS[level];
    let items: Falling[] = [];
    let caught = 0;
    let mistakes = 0;
    let key = 0;
    let sinceTarget = 0;
    let lastX = 0.5;
    let wait = 1.2;
    let last = performance.now();
    let frame = 0;

    const spawn = () => {
      const want = targets[Math.floor(caught / PER_TARGET)].word;
      // Cứ tối đa ba món là phải có một món đúng, để bé không chờ lâu.
      const good = sinceTarget >= 2 || Math.random() < 0.45;
      sinceTarget = good ? 0 : sinceTarget + 1;
      const word = good ? want : shuffle(words.filter((w) => w !== want))[0];
      let x = lastX;
      while (Math.abs(x - lastX) < 0.2) x = 0.1 + Math.random() * 0.8;
      lastX = x;
      items = [...items, { key: key++, item: vocab(word), x, y: -0.15 }];
    };

    const grab = (f: Falling, width: number) => {
      const want = targets[Math.floor(caught / PER_TARGET)];
      if (f.item.id !== want.id) {
        mistakes++;
        live.current.sfx('wrong');
        live.current.speak(`That is ${article(f.item.word)} ${f.item.word}.`);
        return;
      }
      caught++;
      setCount(caught);
      live.current.sfx('correct');
      const box = fieldRef.current?.getBoundingClientRect();
      if (box) popConfetti({ x: (box.left + f.x * width) / window.innerWidth, y: (box.bottom - 80) / window.innerHeight });
      if (caught >= GOAL) {
        items = [];
        live.current.speakThen('Perfect!', () => live.current.onComplete(starsForMistakes(mistakes)));
      } else if (caught % PER_TARGET === 0) {
        // Đổi món cần hứng: dọn sạch màn để bé không bị tính nhầm món cũ.
        items = [];
        sinceTarget = 0;
        wait = 1.6;
        live.current.speak(`Yes! ${catchLine(targets[caught / PER_TARGET].word)}`);
      } else {
        live.current.speak('Yes!');
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const field = fieldRef.current;
      if (field && caught < GOAL) {
        const w = field.clientWidth;
        const h = field.clientHeight;
        const before = items;
        wait -= dt;
        if (wait <= 0) {
          spawn();
          wait = FALL[level] / 4;
        }
        for (const f of [...items]) {
          f.y += dt / FALL[level];
          const nearBasket = f.y * h > h - 125 && f.y * h < h - 65;
          if (nearBasket && Math.abs(f.x - petX.current) * w < 52) {
            items = items.filter((o) => o !== f);
            grab(f, w);
            if (!items.length) break;
          } else if (f.y > 1) {
            items = items.filter((o) => o !== f);
          }
        }
        if (items !== before) setFalling(items);
        for (const f of items) {
          const el = nodes.current.get(f.key);
          if (el) el.style.transform = `translate(${f.x * w - ITEM / 2}px, ${f.y * h}px)`;
        }
        if (petRef.current) petRef.current.style.transform = `translateX(${petX.current * w - 50}px)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [level, targets]);

  const moveTo = (clientX: number) => {
    const box = fieldRef.current?.getBoundingClientRect();
    if (box) petX.current = Math.min(0.92, Math.max(0.08, (clientX - box.left) / box.width));
  };

  return (
    <GameFrame title="Hứng đồ 🧺" hint="Kéo thú cưng sang hai bên để hứng" step={count} totalSteps={GOAL} onExit={onExit}>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-center gap-4 rounded-3xl bg-white/80 p-3">
          <SpeakerButton onClick={() => speak(catchLine(target.word))} />
          <div>
            <p className="text-sm font-bold text-slate-500">Hứng cho được</p>
            <p data-testid="target" data-word={target.word} className="text-2xl font-extrabold text-slate-800">
              {level === 'level3' ? '🔊 nghe nhé' : target.word}
            </p>
          </div>
        </div>
        <div
          ref={fieldRef}
          role="application"
          aria-label="Sân hứng đồ, dùng ngón tay hoặc phím mũi tên trái phải"
          tabIndex={0}
          onPointerDown={(e) => moveTo(e.clientX)}
          onPointerMove={(e) => moveTo(e.clientX)}
          onKeyDown={(e) => {
            const step = e.key === 'ArrowLeft' ? -0.12 : e.key === 'ArrowRight' ? 0.12 : 0;
            if (step) petX.current = Math.min(0.92, Math.max(0.08, petX.current + step));
          }}
          className="relative h-[min(60dvh,520px)] min-h-[340px] touch-none overflow-hidden rounded-3xl border-4 border-white bg-gradient-to-b from-sky-300 via-sky-100 to-lime-200"
        >
          <span aria-hidden className="absolute left-6 top-5 text-5xl opacity-70">☁️</span>
          <span aria-hidden className="absolute right-8 top-14 text-6xl opacity-60">☁️</span>
          {falling.map((f) => (
            <div
              key={f.key}
              ref={(el) => {
                if (el) nodes.current.set(f.key, el);
                else nodes.current.delete(f.key);
              }}
              data-falling={f.item.word}
              style={{ width: ITEM, transform: 'translateY(-200px)' }}
              className="absolute left-0 top-0 text-center text-[46px] leading-[56px]"
            >
              {f.item.emoji}
            </div>
          ))}
          <div ref={petRef} className="absolute bottom-0 left-0 w-[100px]">
            <span aria-hidden className="absolute -top-7 left-1/2 z-10 -translate-x-1/2 text-6xl leading-none">🧺</span>
            {pet && (
              <PetAvatar art={speciesOf(pet.species).art} stage={stageOf(pet.carePoints) as 0 | 1 | 2 | 3} mood={mood(pet)} size={100} wear={outfitOf(pet)} />
            )}
          </div>
        </div>
      </div>
    </GameFrame>
  );
}
