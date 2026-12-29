import { describe, expect, it } from 'vitest';
import voiceIndex from '../../../public/voice/index.json';
import { ITEM_ART } from '../../components/pet/petItemScenes';
import { defaultProgress } from '../../hooks/useProgress';
import { mergeProgress } from '../../utils/mergeProgress';
import { applyAction } from '../../utils/petLogic';
import { clipId, splitSentences } from '../../utils/voiceClips';
import { ROOMS, newPet } from '../pet';
import { PET_ITEMS } from '../petItems';

describe('đồ vật trong phòng thú', () => {
  it('món nào cũng có hình và cảnh riêng, không thừa không thiếu', () => {
    expect(Object.keys(ITEM_ART).sort()).toEqual(PET_ITEMS.map((i) => i.id).sort());
  });

  it('phòng nào (trừ phòng ấp) cũng có đồ để mua', () => {
    for (const r of ROOMS) {
      if (r.id !== 'incubator') expect(PET_ITEMS.filter((i) => i.room === r.id).length, r.id).toBeGreaterThan(1);
    }
  });

  it('chơi với món nào cũng làm thú vui hơn', () => {
    const pet = { ...newPet(), happy: 40 };
    for (const i of PET_ITEMS) expect(applyAction(pet, i).pet.happy, i.id).toBeGreaterThan(40);
  });

  it('câu nói nào cũng đã thu giọng Mỹ', () => {
    const recorded = new Set(voiceIndex as string[]);
    const missing = PET_ITEMS.flatMap((i) => splitSentences(i.say)).filter((s) => !recorded.has(clipId(s, 'narrator')));
    expect(missing).toEqual([]);
  });

  it('gộp hai máy: giữ đồ đã mua ở cả hai bên', () => {
    const a = { ...defaultProgress, petItems: ['drum', 'kite'] };
    const b = { ...defaultProgress, petItems: ['kite', 'teddy'] };
    expect(mergeProgress(a, b).petItems?.sort()).toEqual(['drum', 'kite', 'teddy']);
    expect(mergeProgress(defaultProgress, b).petItems).toEqual(['kite', 'teddy']);
    expect(mergeProgress(defaultProgress, defaultProgress).petItems).toBeUndefined();
  });
});
