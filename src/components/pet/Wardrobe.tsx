import { ShoppingBasket } from 'lucide-react';
import { useState } from 'react';
import { speciesOf, stageOf } from '../../data/pet';
import { ACCESSORY_SLOTS, COSTUME_SETS, accessories } from '../../data/rewards';
import { outfitOf, toggleSet, toggleWear, wearingSet, type Outfit } from '../../utils/petWearing';
import type { AccessorySlot, PetAccessory, PetState } from '../../types';
import { PetAvatar } from './PetAvatar';
import { BodyWear, torsoOf } from './petCostumes';
import { RIGS } from './petParts';
import { FaceWear, HandWear, Hat, NeckWear } from './petWear';

const TABS = [{ id: 'sets', label: 'Theo bộ', emoji: '🎭' }, ...ACCESSORY_SLOTS] as const;

/** Khung nhìn vừa khít món đồ, tính theo thú cỡ lớn nhất. */
const ICON_BOX: Partial<Record<AccessorySlot, string>> = {
  hat: '20 -2 80 60', face: '32 28 56 32', neck: '36 60 48 32', body: '15 60 90 52', hand: '86 66 44 48',
};

function ItemIcon({ item }: { item: PetAccessory }) {
  const box = ICON_BOX[item.slot];
  if (!item.drawn || !box) return <div className="text-[28px] leading-9">{item.emoji}</div>;
  const rig = RIGS[3];
  return (
    <svg viewBox={box} className="mx-auto h-9 w-14" aria-hidden>
      {item.slot === 'hat' && <Hat id={item.id} y={34} />}
      {item.slot === 'face' && <FaceWear id={item.id} y={44} dx={15} />}
      {item.slot === 'neck' && <NeckWear id={item.id} y={66} />}
      {item.slot === 'body' && <BodyWear id={item.id} torso={torsoOf(rig)} />}
      {item.slot === 'hand' && <HandWear id={item.id} rig={rig} />}
    </svg>
  );
}

/** Tủ đồ chung: mua theo bộ hoá trang hoặc theo từng vị trí mặc. */
export function Wardrobe({ pet, onWear, onBuy }: {
  pet: PetState;
  onWear: (pet: PetState) => void;
  onBuy: (item: PetAccessory) => void;
}) {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('sets');
  const [setId, setSetId] = useState(COSTUME_SETS[0].id);
  const outfit = outfitOf(pet);
  const set = COSTUME_SETS.find((s) => s.id === setId)!;
  const setItems = set.items.map((id) => accessories.find((a) => a.id === id)!);
  const ownedCount = setItems.filter((a) => pet.accessories.includes(a.id)).length;
  const preview: Outfit = Object.fromEntries(setItems.map((a) => [a.slot, a.id]));

  const card = (a: PetAccessory) => {
    const owned = pet.accessories.includes(a.id);
    const wearing = outfit[a.slot] === a.id;
    return (
      <button
        key={a.id}
        type="button"
        aria-pressed={owned ? wearing : undefined}
        onClick={() => (owned ? onWear(toggleWear(pet, a)) : onBuy(a))}
        className={`min-h-[96px] rounded-2xl border-b-4 p-2 ${
          owned
            ? wearing ? 'bg-lime-100 border-lime-400' : 'bg-sky-50 border-sky-300'
            : 'bg-white border-slate-300 active:border-b-0 active:translate-y-1'
        }`}
      >
        <ItemIcon item={a} />
        <div className="text-[11px] font-bold text-slate-600 leading-tight">{a.label}</div>
        <div className="text-[10px] font-extrabold text-amber-700">
          {owned ? (wearing ? 'Đang mặc ✅' : 'Bấm để mặc') : `⭐ ${a.cost}`}
        </div>
      </button>
    );
  };

  return (
    <section>
      <h2 className="mt-6 mb-2 text-base font-extrabold text-slate-700 flex items-center gap-2">
        <ShoppingBasket size={18} /> Tủ đồ chung · cả đàn mặc được
      </h2>
      <div className="grid grid-cols-4 gap-1 rounded-2xl bg-slate-100 p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            aria-label={t.label}
            aria-pressed={tab === t.id}
            className={`min-h-[52px] rounded-xl text-[11px] font-extrabold leading-tight ${
              tab === t.id ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'
            }`}
          >
            <span className="block text-lg leading-6">{t.emoji}</span>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'sets' ? (
        <>
          <p className="mt-1.5 px-1 text-xs font-bold text-slate-500">
            Chọn một bộ để xem thú mặc thử. Mua dần từng món rồi mặc cả bộ.
          </p>
          <div className="mt-2 grid grid-cols-4 gap-1.5">
            {COSTUME_SETS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSetId(s.id)}
                aria-label={s.label}
                aria-pressed={s.id === setId}
                className={`min-h-[60px] rounded-2xl border-2 p-1 text-[11px] font-extrabold leading-tight ${
                  s.id === setId ? 'bg-amber-100 border-amber-400 text-amber-950' : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                <span className="block text-2xl leading-8">{s.emoji}</span>
                {s.label}
              </button>
            ))}
          </div>

          <div data-testid="costume-set" className="mt-2 rounded-3xl bg-gradient-to-b from-amber-50 to-orange-100 p-3">
            <div className="flex items-center gap-4">
              <div className="shrink-0 px-3 pt-4">
                <PetAvatar
                  art={speciesOf(pet.species).art}
                  stage={Math.max(1, stageOf(pet.carePoints)) as 1 | 2 | 3}
                  size={116}
                  wear={preview}
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-lg font-extrabold leading-tight text-slate-800">{set.label}</p>
                <p className="text-xs font-bold text-slate-500">đã có {ownedCount}/{setItems.length} món</p>
                <button
                  type="button"
                  disabled={!ownedCount}
                  onClick={() => onWear(toggleSet(pet, set))}
                  className="mt-2 min-h-[48px] w-full rounded-2xl border-b-4 border-lime-600 bg-lime-400 px-2 text-sm font-extrabold text-lime-950 disabled:border-slate-300 disabled:bg-slate-200 disabled:text-slate-500"
                >
                  {!ownedCount ? 'Mua món đầu tiên nhé' : wearingSet(pet, set) ? 'Cởi cả bộ' : 'Mặc cả bộ'}
                </button>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">{setItems.map(card)}</div>
          </div>
        </>
      ) : (
        <>
          <p className="mt-1.5 px-1 text-xs font-bold text-slate-500">
            Mỗi vị trí chỉ mặc được một món. Bấm món đã có để mặc hoặc cởi.
          </p>
          <div className="mt-2 grid grid-cols-3 sm:grid-cols-4 gap-2">
            {accessories.filter((a) => a.slot === tab).map(card)}
          </div>
        </>
      )}
    </section>
  );
}
