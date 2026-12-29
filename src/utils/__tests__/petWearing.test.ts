import { describe, expect, it } from 'vitest';
import { newPet } from '../../data/pet';
import { COSTUME_SETS, accessories } from '../../data/rewards';
import { giveAccessory, outfitOf, recoverAccessories, toggleSet, toggleWear, wearingSet } from '../petWearing';

const cap = accessories.find((a) => a.id === 'cap')!;

describe('đồ thú đang mặc', () => {
  it('mua món thứ hai cùng vị trí thì mặc món mới, món cũ vẫn còn', () => {
    const pet = giveAccessory(giveAccessory(newPet(), 'cap'), 'tophat');
    expect(outfitOf(pet).hat).toBe('tophat');
    expect(pet.accessories).toEqual(['cap', 'tophat']);
    expect(outfitOf(toggleWear(pet, cap)).hat).toBe('cap');
  });

  it('bấm món đang mặc thì cởi ra, bấm lại thì mặc vào', () => {
    const off = toggleWear(giveAccessory(newPet(), 'cap'), cap);
    expect(outfitOf(off).hat).toBeUndefined();
    expect(outfitOf(toggleWear(off, cap)).hat).toBe('cap');
  });

  it('hồ sơ cũ chưa có worn thì mặc món mua sau cùng', () => {
    expect(outfitOf({ ...newPet(), accessories: ['cap', 'crown', 'glasses'] })).toEqual({ hat: 'crown', face: 'glasses' });
  });

  it('trả lại món đã mua mà thú chưa nhận, bỏ qua id lạ', () => {
    expect(recoverAccessories(newPet(), ['cap', 'bone']).accessories).toEqual(['cap']);
  });

  it('mặc cả bộ: chỉ mặc món đã có, cởi đồ bộ khác, giữ hào quang; bấm lại thì cởi', () => {
    const set = COSTUME_SETS.find((s) => s.id === 'football')!;
    const pet = { ...newPet(), accessories: ['heromask', 'cape', 'hearts', 'jersey', 'football'] };
    const on = toggleSet(pet, set);
    expect(outfitOf(on)).toEqual({ body: 'jersey', hand: 'football', aura: 'hearts' });
    expect(wearingSet(on, set)).toBe(true);
    expect(outfitOf(toggleSet(on, set))).toEqual({ aura: 'hearts' });
  });
});

describe('danh mục đồ', () => {
  it('id không trùng; mỗi bộ gồm món có thật, mỗi vị trí nhiều nhất một món', () => {
    expect(new Set(accessories.map((a) => a.id)).size).toBe(accessories.length);
    for (const set of COSTUME_SETS) {
      const slots = set.items.map((id) => accessories.find((a) => a.id === id)?.slot);
      expect(slots, set.id).not.toContain(undefined);
      expect(new Set(slots).size, set.id).toBe(slots.length);
    }
  });
});
