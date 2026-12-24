import { describe, expect, it } from 'vitest';
import {
  addFood, applyAction, applyDecay, applyFeed, canFeed, canIncubate, foodShop, hatchProgress,
  incubate, incubateCooldown, incubationsLeft, isEgg, mood, neediest, toNextStage,
} from '../petLogic';
import { PET_ACTIONS, newPet, stageOf } from '../../data/pet';
import { topics } from '../../data/topics';
import { ACCESSORY_SLOTS, accessories } from '../../data/rewards';
import { foodByCategory } from '../petLogic';

const hoursAgo = (h: number) => new Date(Date.now() - h * 3_600_000).toISOString();
const act = (id: string) => PET_ACTIONS.find((a) => a.id === id)!;

describe('hao hụt theo thời gian', () => {
  it('để lâu thì chỉ số giảm', () => {
    const pet = { ...newPet(), lastTick: hoursAgo(5) };
    const after = applyDecay(pet);
    expect(after.hunger).toBeLessThan(pet.hunger);
    expect(after.clean).toBeLessThan(pet.clean);
  });

  // Quy tắc UX: không phạt nặng trẻ nhỏ.
  it('KHÔNG BAO GIỜ xuống dưới 0, thú không chết', () => {
    const pet = { ...newPet(), lastTick: hoursAgo(24 * 30) };
    const after = applyDecay(pet);
    for (const n of ['hunger', 'clean', 'happy', 'energy', 'bladder'] as const) {
      expect(after[n], n).toBeGreaterThanOrEqual(0);
    }
  });

  it('chặn hao hụt ở 48 giờ — đi nghỉ một tuần về thú không kiệt quệ hơn', () => {
    const twoDays = applyDecay({ ...newPet(), lastTick: hoursAgo(48) });
    const oneMonth = applyDecay({ ...newPet(), lastTick: hoursAgo(24 * 30) });
    expect(oneMonth.hunger).toBe(twoDays.hunger);
  });

  it('nhịn quá lâu thì bị bẩn thêm', () => {
    const pet = { ...newPet(), bladder: 5, clean: 100, lastTick: hoursAgo(3) };
    const after = applyDecay(pet);
    expect(after.bladder).toBe(0);
    expect(after.clean).toBeLessThan(100);
  });

  it('gọi liên tục trong vài giây không làm tụt chỉ số', () => {
    const pet = newPet();
    const after = applyDecay(applyDecay(applyDecay(pet)));
    expect(after.hunger).toBe(pet.hunger);
  });
});

describe('hành động chăm sóc', () => {
  it('tắm thì sạch đầy và vui hơn', () => {
    const pet = { ...newPet(), clean: 10, happy: 50 };
    const { pet: after } = applyAction(pet, act('bath'));
    expect(after.clean).toBe(100);
    expect(after.happy).toBeGreaterThan(50);
  });

  it('cho đi vệ sinh thì nhẹ bụng', () => {
    const { pet: after } = applyAction({ ...newPet(), bladder: 0 }, act('toilet'));
    expect(after.bladder).toBe(100);
  });

  it('chơi thì vui hơn nhưng tốn sức và nhanh đói', () => {
    const pet = { ...newPet(), happy: 40, energy: 80, hunger: 60 };
    const { pet: after } = applyAction(pet, act('play'));
    expect(after.happy).toBeGreaterThan(40);
    expect(after.energy).toBeLessThan(80);
    expect(after.hunger).toBeLessThan(60);
  });

  it('chỉ số không bao giờ vượt 100', () => {
    const { pet: after } = applyAction({ ...newPet(), happy: 98 }, act('play'));
    expect(after.happy).toBe(100);
  });
});

describe('cho ăn', () => {
  const shop = foodShop(topics);
  const apple = shop.find((f) => f.word === 'apple')!;

  it('cửa hàng lấy từ chính từ vựng chủ đề đồ ăn', () => {
    expect(shop.length).toBeGreaterThan(10);
    expect(apple.emoji).toBe('🍎');
    expect(apple.meaningVi).toBe('quả táo');
    // từ nâng cao thì đắt hơn và no hơn
    const dessert = shop.find((f) => f.word === 'dessert')!;
    expect(dessert.cost).toBeGreaterThan(apple.cost);
    expect(dessert.nutrition).toBeGreaterThan(apple.nutrition);
  });

  it('không cho ăn được khi tủ lạnh trống', () => {
    const pet = newPet();
    expect(canFeed(pet, apple.vocabId)).toBe(false);
    const { pet: after } = applyFeed(pet, apple);
    expect(after.hunger).toBe(pet.hunger);
  });

  it('ăn xong thì no hơn và hết một phần trong tủ', () => {
    const pet = addFood({ ...newPet(), hunger: 30 }, apple.vocabId, 2);
    const { pet: after } = applyFeed(pet, apple);
    expect(after.hunger).toBeGreaterThan(30);
    expect(after.food[apple.vocabId]).toBe(1);
  });

  it('ăn nhiều thì mót đi vệ sinh', () => {
    const pet = addFood({ ...newPet(), bladder: 100 }, apple.vocabId, 1);
    const { pet: after } = applyFeed(pet, apple);
    expect(after.bladder).toBeLessThan(100);
  });
});

describe('thú lớn lên', () => {
  it('bắt đầu từ trứng', () => {
    expect(stageOf(newPet().carePoints)).toBe(0);
  });

  it('chăm nhiều thì lên giai đoạn và báo grewUp đúng một lần', () => {
    let pet = { ...newPet(), carePoints: 24 };
    const first = applyAction(pet, act('bath')); // +3 -> 27, vượt mốc 25
    expect(first.grewUp).toBe(true);
    expect(stageOf(first.pet.carePoints)).toBe(1);

    pet = first.pet;
    const second = applyAction(pet, act('bath'));
    expect(second.grewUp).toBe(false);
  });

  it('tới giai đoạn cuối thì không còn mốc kế tiếp', () => {
    expect(toNextStage(0)?.next).toBe(1);
    expect(toNextStage(500)).toBeNull();
  });
});

describe('tâm trạng và nhắc nhở', () => {
  it('chỉ nhắc khi có chỉ số dưới 40', () => {
    expect(neediest(newPet())).toBeNull();
    expect(neediest({ ...newPet(), hunger: 10 })?.need).toBe('hunger');
  });

  it('nhắc cái thấp nhất trước', () => {
    const n = neediest({ ...newPet(), hunger: 30, clean: 10 });
    expect(n?.need).toBe('clean');
  });

  it('tâm trạng theo mức trung bình', () => {
    expect(mood(newPet())).toBe('happy');
    expect(mood({ ...newPet(), hunger: 0, clean: 0, happy: 0, energy: 0, bladder: 0 })).toBe('sad');
  });
});

describe('ấp trứng', () => {
  const EGG = newPet();
  const sec = (n: number) => new Date(Date.now() + n * 1000);

  it('thú mới bắt đầu là trứng', () => {
    expect(isEgg(EGG)).toBe(true);
    expect(incubationsLeft(EGG)).toBeGreaterThan(5);
    expect(hatchProgress(EGG)).toBe(0);
  });

  it('ủ một lần thì ấm đầy và tiến thêm', () => {
    const { pet, tooSoon, hatched } = incubate(EGG);
    expect(tooSoon).toBe(false);
    expect(hatched).toBe(false);
    expect(pet.warmth).toBe(100);
    expect(pet.carePoints).toBeGreaterThan(EGG.carePoints);
    expect(hatchProgress(pet)).toBeGreaterThan(0);
  });

  // Đây là lý do có phòng ấp: bấm liên tục KHÔNG nở ngay được.
  it('bấm liên tục thì bị chặn bởi thời gian chờ', () => {
    const first = incubate(EGG);
    const second = incubate(first.pet);
    expect(second.tooSoon).toBe(true);
    expect(second.pet.carePoints).toBe(first.pet.carePoints);
  });

  it('chờ đủ thời gian thì ủ tiếp được', () => {
    const first = incubate(EGG);
    expect(incubateCooldown(first.pet)).toBeGreaterThan(0);
    const later = sec(61);
    expect(canIncubate(first.pet, later)).toBe(true);
    const second = incubate(first.pet, later);
    expect(second.tooSoon).toBe(false);
    expect(second.pet.carePoints).toBeGreaterThan(first.pet.carePoints);
  });

  it('ủ đủ số lần thì trứng nở và hết là trứng', () => {
    let pet = EGG;
    let t = 0;
    let hatched = false;
    for (let i = 0; i < 20 && !hatched; i++) {
      const r = incubate(pet, sec(t));
      pet = r.pet;
      hatched = r.hatched;
      t += 61;
    }
    expect(hatched).toBe(true);
    expect(isEgg(pet)).toBe(false);
    expect(stageOf(pet.carePoints)).toBe(1);
    expect(hatchProgress(pet)).toBe(1);
  });

  it('trứng nguội dần nếu bỏ quên', () => {
    const pet = { ...EGG, warmth: 100, lastTick: hoursAgo(4) };
    expect(applyDecay(pet).warmth).toBeLessThan(100);
  });

  it('đã nở rồi thì không ủ được nữa', () => {
    const grown = { ...EGG, carePoints: 100 };
    const r = incubate(grown);
    expect(r.pet.carePoints).toBe(100);
    expect(canIncubate(grown)).toBe(false);
  });
});

describe('phân loại thức ăn & phụ kiện', () => {
  const shop = foodShop(topics);

  it('có đủ 5 nhóm thức ăn, nhóm đồ cho thú đứng đầu', () => {
    const groups = foodByCategory(shop);
    expect(groups.map((g) => g.id)).toEqual(['treat', 'fruit', 'main', 'sweet', 'drink']);
    expect(groups[0].items.length).toBeGreaterThanOrEqual(10);
  });

  it('đồ chuyên cho thú làm thú vui hơn hẳn đồ thường', () => {
    const bone = shop.find((f) => f.vocabId === 'treat-bone')!;
    const rice = shop.find((f) => f.word === 'rice')!;
    expect(bone.happyBonus).toBeGreaterThan(0);
    expect(rice.happyBonus).toBe(0);

    const pet = { ...newPet(), happy: 50, carePoints: 100 };
    const withBone = applyFeed(addFood(pet, bone.vocabId), bone).pet;
    const withRice = applyFeed(addFood(pet, rice.vocabId), rice).pet;
    expect(withBone.happy).toBeGreaterThan(withRice.happy);
  });

  it('mọi món đều có từ tiếng Anh, nghĩa và câu ví dụ — mua cũng là học', () => {
    for (const f of shop) {
      expect(f.word.trim(), f.vocabId).toBeTruthy();
      expect(f.meaningVi.trim(), f.vocabId).toBeTruthy();
      expect(f.sentence.trim().length, f.vocabId).toBeGreaterThan(8);
      expect(f.emoji.trim(), f.vocabId).toBeTruthy();
    }
  });

  it('không có vocabId trùng nhau giữa đồ cho thú và từ vựng', () => {
    const ids = shop.map((f) => f.vocabId);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('phụ kiện chỉ còn đồ mặc, không còn nhóm thức ăn', () => {
    const slots = new Set(accessories.map((a) => a.slot));
    expect(slots.has('food' as never)).toBe(false);
    for (const sl of ACCESSORY_SLOTS) {
      expect(accessories.filter((a) => a.slot === sl.id).length, sl.id).toBeGreaterThan(2);
    }
  });

  it('không có phụ kiện nào trùng id', () => {
    const ids = accessories.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
