import { describe, expect, it } from 'vitest';
import { newPet } from '../../data/pet';
import { accessories } from '../../data/rewards';
import { giveAccessory, outfitOf, recoverAccessories, toggleWear } from '../petWearing';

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
});
