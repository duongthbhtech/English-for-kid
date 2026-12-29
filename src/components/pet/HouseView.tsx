import { ROOMS, speciesOf, stageOf } from '../../data/pet';
import { HOME_ROOMS, shownDecor, type HomeRoom } from '../../data/petDecor';
import { mood } from '../../utils/petLogic';
import { outfitOf } from '../../utils/petWearing';
import type { PetDecor, PetState } from '../../types';
import { PetAvatar } from './PetAvatar';
import { RoomBackdrop } from './petDecorArt';

/** Cả đàn ở trong nhà: con đang bế ở phòng đang mở, các con khác chia ra những phòng còn lại. */
export function petsByRoom(pets: PetState[], activeId: string, room: HomeRoom): Record<HomeRoom, PetState[]> {
  const out = Object.fromEntries(HOME_ROOMS.map((r) => [r, [] as PetState[]])) as Record<HomeRoom, PetState[]>;
  const rest = HOME_ROOMS.filter((r) => r !== room);
  let i = 0;
  for (const p of pets) {
    if (p.species === activeId) out[room].push(p);
    else out[rest[i++ % rest.length]].push(p);
  }
  return out;
}

/** Ngôi nhà cắt dọc như nhà búp bê: thấy mọi phòng một lúc, bấm phòng nào thì vào phòng đó. */
export function HouseView({ decor, pets, activeId, room, onEnter }: {
  decor?: PetDecor;
  pets: PetState[];
  activeId: string;
  room: HomeRoom;
  onEnter: (room: HomeRoom) => void;
}) {
  const living = petsByRoom(pets, activeId, room);
  return (
    <section data-testid="house" className="rounded-[2rem] border-4 border-white bg-gradient-to-b from-sky-200 to-lime-200 p-3">
      <div className="mx-auto max-w-[560px]">
        <svg viewBox="0 0 360 84" className="block w-full" aria-hidden>
          <path d="M 268 60 V 14 H 298 V 60 z" fill="#e8925a" stroke="#3a1a1e" strokeWidth="3" />
          <path d="M 262 8 H 304 V 18 H 262 z" fill="#ffb07a" stroke="#3a1a1e" strokeWidth="3" strokeLinejoin="round" />
          <path d="M 180 6 L 356 82 H 4 z" fill="#ff7a7a" stroke="#3a1a1e" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="180" cy="52" r="15" fill="#bfeaff" stroke="#3a1a1e" strokeWidth="3" />
          <path d="M 180 37 V 67 M 165 52 H 195" stroke="#3a1a1e" strokeWidth="2.4" />
        </svg>
        <div className="grid grid-cols-2 gap-1.5 border-x-[6px] border-[#3a1a1e] bg-[#3a1a1e] py-1.5">
          {HOME_ROOMS.map((id) => {
            const meta = ROOMS.find((r) => r.id === id)!;
            const garden = id === 'playground';
            return (
              <button
                key={id}
                type="button"
                aria-label={`Vào ${meta.label}`}
                onClick={() => onEnter(id)}
                className={`relative overflow-hidden rounded-lg active:brightness-95 ${garden ? 'col-span-2 aspect-[4/3]' : 'aspect-[6/5]'}`}
              >
                <RoomBackdrop room={id} placed={shownDecor(decor, id)} />
                <span className="absolute inset-x-0 bottom-[3%] flex items-end justify-center">
                  {living[id].map((p) => (
                    <span key={p.species} className="aspect-square" style={{ width: garden ? '20%' : living[id].length > 2 ? '26%' : '36%' }}>
                      <PetAvatar art={speciesOf(p.species).art} stage={stageOf(p.carePoints) as 0 | 1 | 2 | 3} mood={mood(p)} size="100%" wear={outfitOf(p)} />
                    </span>
                  ))}
                </span>
                <span className="absolute left-1.5 top-1.5 rounded-full bg-white/90 px-2 py-0.5 text-xs font-extrabold text-slate-700">
                  {meta.emoji} {meta.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="mt-2 text-center text-sm font-extrabold text-slate-700">Bấm vào một phòng để vào chơi nhé!</p>
    </section>
  );
}
