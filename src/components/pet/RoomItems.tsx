import { decorFor, isGift, ownsDecor, shownDecor, type DecorItem, type HomeRoom } from '../../data/petDecor';
import type { PetItem } from '../../data/petItems';
import type { PetDecor } from '../../types';
import { DecorIcon } from './petDecorArt';
import { ItemIcon } from './petItemScenes';

/** Kệ gỗ trong phòng: đồ đã mua nằm ở đây, bấm vào là thú lấy ra chơi. */
export function RoomShelf({ items, using, onUse }: { items: PetItem[]; using?: string; onUse: (i: PetItem) => void }) {
  if (!items.length) {
    return (
      <p className="mt-3 rounded-2xl border-2 border-dashed border-white/80 px-3 py-2 text-center text-sm font-bold text-black/50">
        Kệ đồ còn trống. Mua đồ ở bên dưới cho thú chơi nhé! 👇
      </p>
    );
  }
  return (
    <div data-testid="room-shelf" className="mt-3">
      <div className="flex flex-wrap items-end justify-center gap-1.5">
        {items.map((i) => (
          <button
            key={i.id}
            type="button"
            aria-label={`Chơi với ${i.word} (${i.meaningVi})`}
            aria-pressed={using === i.id}
            onClick={() => onUse(i)}
            className="grid min-w-[76px] place-items-center rounded-2xl bg-white/75 px-1.5 pt-1.5 pb-1 active:translate-y-1"
          >
            {/* Thú đang cầm món này thì trên kệ chỉ còn bóng mờ. */}
            <span className={`transition-opacity ${using === i.id ? 'opacity-20' : ''}`}><ItemIcon id={i.id} /></span>
            <span className="text-xs font-extrabold leading-tight text-slate-700">{i.word}</span>
          </button>
        ))}
      </div>
      <div aria-hidden className="mt-1 h-2.5 rounded-full border-b-4 border-amber-800/60 bg-amber-600" />
    </div>
  );
}

/** Những món của phòng này mà bé chưa mua. */
export function RoomShop({ items, stars, onBuy }: { items: PetItem[]; stars: number; onBuy: (i: PetItem) => void }) {
  return (
    <section data-testid="room-shop">
      {items.length === 0 ? (
        <p className="rounded-2xl bg-white px-3 py-2 text-center text-sm font-bold text-slate-500">
          Phòng này đã đủ đồ rồi. Bấm món trên kệ để thú chơi nhé! 🏆
        </p>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {items.map((i) => (
            <button
              key={i.id}
              type="button"
              aria-label={`Mua ${i.word} (${i.meaningVi}), ${i.cost} sao`}
              onClick={() => onBuy(i)}
              className={`grid place-items-center rounded-2xl border-b-4 p-2 ${
                stars >= i.cost
                  ? 'bg-white border-slate-300 active:border-b-0 active:translate-y-1'
                  : 'bg-slate-100 border-slate-200 opacity-70'
              }`}
            >
              <ItemIcon id={i.id} size={58} />
              <div className="mt-1 text-xs font-extrabold leading-tight text-slate-700">{i.word}</div>
              <div className="text-[10px] font-bold leading-tight text-slate-500">{i.meaningVi}</div>
              <div className="text-xs font-extrabold text-amber-700">⭐ {i.cost}</div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

/** Đồ trang trí của phòng: chưa có thì mua, có rồi thì bấm để bày ra hoặc cất đi. */
export function DecorShop({ room, decor, stars, onPick }: {
  room: HomeRoom;
  decor?: PetDecor;
  stars: number;
  onPick: (d: DecorItem, owned: boolean) => void;
}) {
  const { own, shared } = decorFor(room);
  const placed = shownDecor(decor, room);
  return (
    <section data-testid="decor-shop" className="flex flex-col gap-3">
      {[['Đồ của riêng phòng này', own] as const, ['Mua một lần, bày được ở mọi phòng trong nhà', shared] as const].map(([title, list]) =>
        list.length > 0 && (
          <div key={title}>
            <h3 className="mb-1.5 px-1 text-sm font-extrabold text-slate-600">{title}</h3>
            <div className="grid grid-cols-3 gap-2">
              {list.map((d) => {
                const owned = ownsDecor(decor, d.id);
                const shown = placed[d.slot] === d.id;
                const name = `${d.word} (${d.meaningVi})`;
                return (
                  <button
                    key={d.id}
                    type="button"
                    aria-label={shown ? `Cất ${name}` : owned ? `Bày ${name}` : `Mua ${name}, ${d.cost} sao`}
                    onClick={() => onPick(d, owned)}
                    className={`grid place-items-center rounded-2xl border-b-4 p-2 ${
                      shown ? 'bg-amber-100 border-amber-400'
                      : owned || stars >= d.cost ? 'bg-white border-slate-300 active:border-b-0 active:translate-y-1'
                      : 'bg-slate-100 border-slate-200 opacity-70'
                    }`}
                  >
                    <DecorIcon id={d.id} />
                    <div className="mt-1 text-xs font-extrabold leading-tight text-slate-700">{d.word}</div>
                    <div className="text-[10px] font-bold leading-tight text-slate-500">{d.meaningVi}</div>
                    <div className="text-xs font-extrabold text-amber-700">{isGift(d.id) && '🎁 '}{shown ? 'Đang bày ✅' : owned ? 'Bày ra' : `⭐ ${d.cost}`}</div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
    </section>
  );
}
