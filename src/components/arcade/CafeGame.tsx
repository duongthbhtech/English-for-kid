import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ARCADE_LINES, CAFE, CUSTOMERS, NUMBERS, orderLine, starsForMistakes, vocab, type Dish } from '../../data/arcade';
import { popConfetti } from '../../utils/celebrate';
import { shuffle } from '../games/types';
import { BigButton } from '../ui/BigButton';
import { GameFrame } from '../ui/GameFrame';
import { SpeakerButton } from '../ui/SpeakerButton';
import type { ArcadeGameProps } from './types';

type Order = { dish: Dish; n: number }[];

export function CafeGame({ level, speech, sfx, onExit, onComplete }: ArcadeGameProps) {
  const { speak, speakThen } = speech;
  const { menu, customers } = CAFE[level];
  const [queue] = useState(() => {
    const { kinds, max } = CAFE[level];
    return shuffle(CUSTOMERS).slice(0, customers).map((face) => ({
      face,
      order: shuffle(menu).slice(0, kinds).map((dish): Order[number] => ({ dish, n: 1 + Math.floor(Math.random() * max) })),
    }));
  });
  const [turn, setTurn] = useState(0);
  const [plate, setPlate] = useState<Record<string, number>>({});
  const [mistakes, setMistakes] = useState(0);
  const [hint, setHint] = useState(false);
  const [happy, setHappy] = useState(false);
  const { face, order } = queue[turn];
  const said = order.map((o) => orderLine(o.dish, o.n)).join(' ');

  useEffect(() => {
    const t = setTimeout(() => speak(`${ARCADE_LINES.hungry} ${said}`), 400);
    return () => clearTimeout(t);
  }, [said, turn, speak]);

  const add = (word: string) => {
    const n = (plate[word] ?? 0) + 1;
    if (happy) return;
    if (n > NUMBERS.length) return sfx('wrong');
    sfx('pop');
    setPlate({ ...plate, [word]: n });
    speak(`${NUMBERS[n - 1]}.`);
  };

  const takeBack = (word: string) => {
    if (happy) return;
    sfx('flip');
    setPlate({ ...plate, [word]: plate[word] - 1 });
  };

  const serve = () => {
    const right = menu.every((d) => (plate[d.word] ?? 0) === (order.find((o) => o.dish.word === d.word)?.n ?? 0));
    if (!right) {
      sfx('wrong');
      setMistakes((m) => m + 1);
      setHint(true);
      speak(`${ARCADE_LINES.again} ${said}`);
      return;
    }
    sfx('correct');
    popConfetti();
    setHappy(true);
    speakThen(ARCADE_LINES.thanks, () => {
      if (turn + 1 >= customers) return onComplete(starsForMistakes(mistakes));
      setHappy(false);
      setHint(false);
      setPlate({});
      setTurn(turn + 1);
    });
  };

  const onPlate = menu.flatMap((d) => Array.from({ length: plate[d.word] ?? 0 }, (_, i) => ({ word: d.word, i })));

  return (
    <GameFrame title="Quán ăn 🍔" hint="Nghe khách gọi, chạm món rồi bấm dọn" step={turn} totalSteps={customers} onExit={onExit}>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3 rounded-3xl bg-gradient-to-r from-amber-200 to-orange-200 p-3">
          <motion.span
            key={turn}
            initial={{ x: -60, opacity: 0 }}
            animate={happy ? { x: 0, opacity: 1, y: [0, -14, 0, -14, 0] } : { x: 0, opacity: 1 }}
            className="text-7xl leading-none"
          >
            {face}
          </motion.span>
          <div className="min-w-0 flex-1 rounded-3xl bg-white p-3">
            {happy ? (
              <p className="text-xl font-extrabold text-emerald-700">Yum! Thank you! 💚</p>
            ) : (
              <div data-testid="order" data-order={JSON.stringify(order.map((o) => [o.dish.word, o.n]))} className="flex flex-col gap-1">
                {level === 'level3' && !hint ? (
                  <p className="text-xl font-extrabold text-slate-800">🔊 nghe nhé</p>
                ) : (
                  order.map((o) => (
                    <p key={o.dish.word} className="text-lg font-extrabold leading-tight text-slate-800">
                      {orderLine(o.dish, o.n)}
                      {hint && <span className="block text-2xl">{vocab(o.dish.word).emoji.repeat(o.n)}</span>}
                    </p>
                  ))
                )}
              </div>
            )}
          </div>
          <SpeakerButton size="sm" onClick={() => speak(said)} />
        </div>

        <div aria-label="Cái đĩa" role="group" className="flex min-h-[132px] flex-wrap items-center justify-center gap-1 rounded-[3rem] border-8 border-slate-200 bg-white p-3">
          {onPlate.length === 0 && <p className="font-bold text-slate-500">Chạm món bên dưới để bỏ vào đĩa</p>}
          {onPlate.map(({ word, i }) => (
            <motion.button
              key={`${word}-${i}`}
              type="button"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              aria-label={`Bỏ ra ${word}`}
              onClick={() => takeBack(word)}
              className="grid h-12 w-12 place-items-center text-4xl leading-none"
            >
              {vocab(word).emoji}
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {menu.map((d) => (
            <button
              key={d.word}
              type="button"
              aria-label={d.word}
              onClick={() => add(d.word)}
              className="kid-card flex min-h-[88px] flex-col items-center justify-center border-slate-300 bg-white p-2"
            >
              <span className="text-4xl leading-none">{vocab(d.word).emoji}</span>
              {level !== 'level3' && <span className="mt-1 text-sm font-extrabold text-slate-600">{d.word}</span>}
            </button>
          ))}
        </div>
        <BigButton onClick={serve} disabled={happy || onPlate.length === 0}>Dọn cho khách 🛎️</BigButton>
      </div>
    </GameFrame>
  );
}
