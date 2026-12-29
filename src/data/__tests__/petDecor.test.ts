import { describe, expect, it } from 'vitest';
import voiceIndex from '../../../public/voice/index.json';
import { petsByRoom } from '../../components/pet/HouseView';
import { DECOR_ART } from '../../components/pet/petDecorArt';
import { defaultProgress } from '../../hooks/useProgress';
import { mergeProgress } from '../../utils/mergeProgress';
import { clipId, splitSentences } from '../../utils/voiceClips';
import { PET_SPECIES, newPet } from '../pet';
import { DECOR, HOME_ROOMS, decorFor, decorOf, isGift, ownsDecor, shownDecor, toggleDecor } from '../petDecor';

describe('đồ trang trí nhà thú', () => {
  it('món nào cũng có hình, không trùng id, và phòng nào cũng có đồ riêng', () => {
    const ids = DECOR.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(Object.keys(DECOR_ART).sort()).toEqual([...ids].sort());
    for (const r of HOME_ROOMS) expect(decorFor(r).own.length, r).toBeGreaterThan(2);
    expect(decorFor('playground').shared).toEqual([]);
  });

  it('câu nói nào cũng đã thu giọng Mỹ', () => {
    const recorded = new Set(voiceIndex as string[]);
    expect(DECOR.flatMap((d) => splitSentences(d.say)).filter((s) => !recorded.has(clipId(s, 'narrator')))).toEqual([]);
  });

  it('bấm lần nữa thì cất, món cùng chỗ thì thay nhau, phòng khác không đổi', () => {
    const start = { owned: ['wardrobe', 'bookshelf'], placed: { kitchen: { left: 'fridge' } } };
    const a = toggleDecor(start, 'bedroom', decorOf('wardrobe')!);
    expect(a.placed.bedroom).toEqual({ right: 'wardrobe' });
    const b = toggleDecor(a, 'bedroom', decorOf('bookshelf')!);
    expect(b.placed).toEqual({ kitchen: { left: 'fridge' }, bedroom: { right: 'bookshelf' } });
    expect(toggleDecor(b, 'bedroom', decorOf('bookshelf')!).placed.bedroom).toEqual({ right: null });
  });

  it('quà tặng: có sẵn và bày sẵn, cất được, và không đè lên phòng đã bày ở máy khác', () => {
    for (const r of HOME_ROOMS) {
      const gifts = Object.entries(shownDecor(undefined, r));
      expect(gifts.length, r).toBeGreaterThan(0);
      for (const [slot, id] of gifts) {
        expect(decorOf(id!)?.slot).toBe(slot);
        expect([r, undefined]).toContain(decorOf(id!)?.room);
        expect(ownsDecor(undefined, id!)).toBe(true);
      }
    }
    expect(DECOR.filter((d) => isGift(d.id))).toHaveLength(6);
    const away = toggleDecor({ owned: [], placed: {} }, 'bedroom', decorOf('bed')!);
    expect(away).toEqual({ owned: [], placed: { bedroom: { left: null } } });
    expect(shownDecor(away, 'bedroom').left).toBeNull();

    const cloud = { ...defaultProgress, petDecor: { owned: ['bunkbed'], placed: { bedroom: { left: 'bunkbed' } } } };
    const synced = mergeProgress(defaultProgress, cloud, { aNewer: true });
    expect(shownDecor(synced.petDecor, 'bedroom').left).toBe('bunkbed');
  });

  it('gộp hai máy: giữ mọi món đã mua, món đã cất không tự bày lại', () => {
    const older = { ...defaultProgress, petDecor: { owned: ['bed', 'clock'], placed: { bedroom: { left: 'bed' }, kitchen: { art: 'clock' } } } };
    const newer = { ...defaultProgress, petDecor: { owned: ['bed', 'lamp'], placed: { bedroom: { left: null, lamp: 'lamp' } } } };
    const m = mergeProgress(newer, older, { aNewer: true }).petDecor!;
    expect([...m.owned].sort()).toEqual(['bed', 'clock', 'lamp']);
    expect(m.placed).toEqual({ bedroom: { left: null, lamp: 'lamp' }, kitchen: { art: 'clock' } });
    expect(mergeProgress(defaultProgress, older).petDecor).toEqual(older.petDecor);
    expect(mergeProgress(defaultProgress, defaultProgress).petDecor).toBeUndefined();
  });

  it('xem cả nhà: con nào cũng có mặt đúng một lần, con đang bế ở phòng đang mở', () => {
    const pets = PET_SPECIES.map((s) => newPet(s.id));
    const by = petsByRoom(pets, 'fox', 'kitchen');
    expect(by.kitchen.map((p) => p.species)).toEqual(['fox']);
    expect(Object.values(by).flat().map((p) => p.species).sort()).toEqual(PET_SPECIES.map((s) => s.id).sort());
  });
});
