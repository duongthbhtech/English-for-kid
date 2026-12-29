import { useEffect, useState } from 'react';
import { ARCADE_LINES, SORT_GROUPS, SORT_SIZE, starsForMistakes, vocab } from '../../data/arcade';
import { shuffle } from '../games/types';
import { GameFrame } from '../ui/GameFrame';
import { DragPiece } from './DragPiece';
import type { ArcadeGameProps } from './types';

export function SortGame({ level, speech, sfx, onExit, onComplete }: ArcadeGameProps) {
  const { speak, speakThen } = speech;
  const [{ groups, items }] = useState(() => {
    const size = SORT_SIZE[level];
    const picked = shuffle(SORT_GROUPS).slice(0, size.groups);
    return {
      groups: picked,
      items: shuffle(picked.flatMap((g) => shuffle(g.words[level]).slice(0, size.each).map((word) => ({ word, group: g.id })))),
    };
  });
  const [placed, setPlaced] = useState<string[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [shake, setShake] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => speak(ARCADE_LINES.sort), 400);
    return () => clearTimeout(t);
  }, [speak]);

  const pick = (word: string) => {
    setPicked(word);
    speak(`${word}.`);
  };

  const drop = (word: string | null, groupId: string) => {
    const item = items.find((i) => i.word === word);
    const group = groups.find((g) => g.id === groupId);
    if (!item || !group || placed.includes(item.word)) return;
    if (item.group !== groupId) {
      sfx('wrong');
      setMistakes((m) => m + 1);
      setShake(groupId);
      setTimeout(() => setShake(null), 400);
      speak(ARCADE_LINES.oops);
      return;
    }
    sfx('correct');
    const next = [...placed, item.word];
    setPlaced(next);
    setPicked(null);
    if (next.length === items.length) speakThen(`${group.en}. Great job!`, () => onComplete(starsForMistakes(mistakes)));
    else speak(`${group.en}.`);
  };

  const left = items.filter((i) => !placed.includes(i.word));

  return (
    <GameFrame title="Dọn đồ 📦" hint="Kéo từng món vào đúng giỏ" step={placed.length} totalSteps={items.length} onExit={onExit}>
      <div className="flex flex-col gap-5">
        <div className="flex min-h-[190px] flex-wrap content-center items-center justify-center gap-3 rounded-3xl bg-amber-100 p-3">
          {left.slice(0, 6).map((i) => (
            <DragPiece key={i.word} label={i.word} picked={picked === i.word} onPick={() => pick(i.word)} onDrop={(g) => drop(i.word, g)}>
              {vocab(i.word).emoji}
            </DragPiece>
          ))}
          {left.length === 0 && <span className="text-6xl">🎉</span>}
        </div>
        <div className={`grid gap-3 ${groups.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
          {groups.map((g) => (
            <button
              key={g.id}
              type="button"
              data-drop={g.id}
              aria-label={`Giỏ ${g.en}`}
              onClick={() => (picked ? drop(picked, g.id) : speak(`${g.en}.`))}
              className={`flex min-h-[150px] flex-col items-center rounded-b-[2.5rem] rounded-t-xl border-4 border-amber-700 bg-amber-300 p-2 transition-transform ${shake === g.id ? '-rotate-3' : ''}`}
            >
              <span className="text-3xl leading-none">{g.emoji}</span>
              <span className="mt-1 text-base font-extrabold leading-tight text-amber-950">{g.en}</span>
              {level === 'level1' && <span className="text-sm font-bold leading-tight text-amber-900">{g.vi}</span>}
              <span className="mt-1 flex flex-wrap justify-center text-2xl leading-tight">
                {items.filter((i) => i.group === g.id && placed.includes(i.word)).map((i) => <span key={i.word}>{vocab(i.word).emoji}</span>)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </GameFrame>
  );
}
