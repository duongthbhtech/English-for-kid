import { describe, expect, it } from 'vitest';
import { freshProgress, loadProgressFor } from '../../hooks/useProgress';
import { PET_SPECIES, newPet, stageOf } from '../../data/pet';
import {
  activePet, adoptEgg, allPets, hasPet, shareCare, switchTo, unlockState, withActivePet, withPets,
} from '../petCollection';
import { giveAccessory, outfitOf } from '../petWearing';
import type { UserProgress } from '../../types';

function base(): UserProgress {
  return freshProgress();
}

describe('bộ sưu tập thú', () => {
  it('hồ sơ mới có đúng một con và con đó đang được bế', () => {
    const p = base();
    expect(allPets(p)).toHaveLength(1);
    expect(activePet(p)!.species).toBe(p.pet!.species);
    expect(p.activePet).toBe(p.pet!.species);
  });

  it('chưa đủ điều kiện thì không nhận được trứng', () => {
    const p = base();
    const locked = PET_SPECIES.find((s) => s.unlock.kind === 'stars')!;
    expect(unlockState(locked, p).open).toBe(false);
    expect(adoptEgg(p, locked.id)).toBe(p);
    expect(hasPet(adoptEgg(p, locked.id), locked.id)).toBe(false);
  });

  it('đủ sao thì nhận được trứng, và con mới là trứng chứ không phải lớn sẵn', () => {
    const panda = PET_SPECIES.find((s) => s.id === 'panda')!;
    expect(panda.unlock).toEqual({ kind: 'stars', n: 20 });

    const p = adoptEgg({ ...base(), stars: 20 }, 'panda');
    expect(hasPet(p, 'panda')).toBe(true);
    expect(activePet(p)!.species).toBe('panda');
    expect(stageOf(activePet(p)!.carePoints), 'thú mới phải bắt đầu từ trứng').toBe(0);
  });

  it('nhận con mới không làm mất con cũ', () => {
    const p0 = base();
    const first = p0.pet!.species;
    const p = adoptEgg({ ...p0, stars: 20 }, 'panda');
    expect(allPets(p)).toHaveLength(2);
    expect(hasPet(p, first)).toBe(true);
  });

  it('mỗi loài chỉ một con, bấm nhận lần nữa không sinh thêm', () => {
    const p = adoptEgg({ ...base(), stars: 20 }, 'panda');
    const again = adoptEgg(p, 'panda');
    expect(allPets(again)).toHaveLength(2);
  });

  it('đổi con thì bản sao pet, tên và phụ kiện đi theo con mới', () => {
    const p = adoptEgg({ ...base(), stars: 20 }, 'panda');
    const first = allPets(p).find((x) => x.species !== 'panda')!;
    const back = switchTo(p, first.species);

    expect(back.activePet).toBe(first.species);
    expect(back.pet!.species).toBe(first.species);
    expect(back.petName).toBe(first.name);
    expect(back.petAccessories).toEqual(first.accessories);
  });

  it('tủ đồ chung: mua cho con này thì con kia cũng có, nhưng không tự mặc theo', () => {
    const two = adoptEgg({ ...base(), stars: 20 }, 'panda');
    const p = withActivePet(two, giveAccessory(two.pet!, 'cap'));
    expect(p.petAccessories).toEqual(['cap']);
    expect(outfitOf(p.pet!)).toEqual({ hat: 'cap' });

    const other = allPets(p).find((x) => x.species !== 'panda')!;
    expect(other.accessories).toEqual(['cap']);
    expect(outfitOf(other)).toEqual({});
  });

  it('gộp tủ riêng đời cũ: không mất món nào, con nào vẫn mặc đúng đồ của con đó', () => {
    const cat = { ...newPet('cat', 'Mi'), accessories: ['cap', 'glasses'] };
    const dog = { ...newPet('dog', 'Bo'), accessories: ['crown'] };
    const p = withPets(base(), [cat, dog], 'dog');
    expect([...p.petAccessories].sort()).toEqual(['cap', 'crown', 'glasses']);
    expect(outfitOf(p.pets![0])).toEqual({ hat: 'cap', face: 'glasses' });
    expect(outfitOf(p.pets![1])).toEqual({ hat: 'crown' });
  });

  it('nhận trứng mới thì con mới dùng được ngay tủ đồ chung', () => {
    const p0 = { ...base(), stars: 20 };
    const p = adoptEgg(withActivePet(p0, giveAccessory(p0.pet!, 'cap')), 'panda');
    expect(p.pet!.species).toBe('panda');
    expect(p.pet!.accessories).toEqual(['cap']);
    expect(outfitOf(p.pet!)).toEqual({});
  });

  it('không đổi sang con chưa có trong đàn', () => {
    const p = base();
    expect(switchTo(p, 'unicorn')).toBe(p);
  });

  it('chăm con đang bế thì cả đàn được chia một phần tư điểm', () => {
    const pets = [newPet('cat', 'Mi'), { ...newPet('dog', 'Bo'), carePoints: 10 }];
    const after = shareCare(pets, 'cat', 8);
    expect(after.find((x) => x.species === 'dog')!.carePoints).toBe(12);
    expect(after.find((x) => x.species === 'cat')!.carePoints, 'con đang bế đã cộng ở chỗ khác').toBe(0);
  });

  it('điểm lẻ thì làm tròn xuống, không tự nhiên sinh điểm', () => {
    const pets = [newPet('cat', 'Mi'), newPet('dog', 'Bo')];
    expect(shareCare(pets, 'cat', 3).find((x) => x.species === 'dog')!.carePoints).toBe(0);
  });

  it('ghi lại con đang bế thì pet và pets không bao giờ lệch nhau', () => {
    const p = withActivePet(base(), { ...base().pet!, carePoints: 42, name: 'Mập' });
    expect(p.pet!.carePoints).toBe(42);
    expect(allPets(p).find((x) => x.species === p.pet!.species)!.carePoints).toBe(42);
    expect(p.petName).toBe('Mập');
  });

  it('điều kiện mở khoá đọc đúng số bé đang có', () => {
    const fox = PET_SPECIES.find((s) => s.id === 'fox')!;
    expect(fox.unlock.kind).toBe('lessons');
    expect(unlockState(fox, base()).have).toBe(0);

    const frog = PET_SPECIES.find((s) => s.id === 'frog')!;
    const result = (id: string, takenAt: string) => ({
      examId: id, title: 'Bài nghe', kind: 'listening' as const, score: 3, total: 4,
      takenAt, level: 'level1' as const, stars: 2,
    });
    const withExams = { ...base(), examHistory: [result('x', '2026-01-01'), result('y', '2026-01-02')] };
    expect(unlockState(frog, withExams).open).toBe(true);
  });

  it('con ở chuồng không đói đi khi bé bỏ quên, chỉ con đang bế mới hao hụt', () => {
    const longAgo = new Date(Date.now() - 48 * 3600_000).toISOString();
    const cat = { ...newPet('cat', 'Mi'), carePoints: 40, hunger: 100, lastTick: longAgo };
    const dog = { ...newPet('dog', 'Bo'), carePoints: 40, hunger: 100, lastTick: longAgo };
    localStorage.setItem(
      'kea.progress.v2.test-chuong',
      JSON.stringify({ ...freshProgress(), pet: cat, pets: [cat, dog], activePet: 'cat' }),
    );

    const loaded = loadProgressFor('test-chuong');
    expect(loaded.pet!.hunger, 'con đang bế phải đói đi sau 2 ngày').toBeLessThan(100);
    expect(allPets(loaded).find((x) => x.species === 'dog')!.hunger).toBe(100);
  });

  it('bốn loài đầu mở sẵn, còn lại phải học mới có', () => {
    const open = PET_SPECIES.filter((s) => s.unlock.kind === 'free');
    expect(open).toHaveLength(4);
    expect(PET_SPECIES).toHaveLength(10);
  });
});
