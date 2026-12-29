import {
  DECAY_PER_HOUR,
  HATCH_AT,
  INCUBATE_COOLDOWN_SEC,
  INCUBATE_POINTS,
  STAGE_THRESHOLDS,
  WARMTH_DECAY_PER_HOUR,
  stageOf,
} from '../data/pet';
import {
  FOOD_CATEGORIES,
  FOOD_CATEGORY_BY_ID,
  PET_TREATS,
  type FoodCategory,
  type FoodItem,
  type PetAction,
} from '../data/pet';
import type { PetState, Topic } from '../types';

const NEEDS = ['hunger', 'clean', 'happy', 'energy', 'bladder'] as const;

function clamp(n: number): number {
  return Math.max(0, Math.min(100, Math.round(n)));
}

/**
 * Tính hao hụt theo thời gian thực đã trôi qua.
 *
 * Quy tắc quan trọng: thú KHÔNG BAO GIỜ chết và chỉ số không xuống dưới 0 —
 * app cho trẻ nhỏ thì bỏ bê vài ngày chỉ nên làm thú buồn, chứ không phạt nặng.
 * Hao hụt cũng bị chặn ở mức 48 giờ để đi nghỉ một tuần về không thấy thú
 * kiệt quệ hoàn toàn.
 */
export function applyDecay(pet: PetState, now: Date = new Date()): PetState {
  const last = new Date(pet.lastTick).getTime();
  const nowMs = now.getTime();
  if (!Number.isFinite(last) || nowMs <= last) {
    return { ...pet, lastTick: now.toISOString() };
  }

  const hours = Math.min(48, (nowMs - last) / 3_600_000);
  if (hours < 1 / 60) return pet; // dưới một phút thì khỏi tính

  const next: PetState = { ...pet, lastTick: now.toISOString() };
  for (const need of NEEDS) {
    next[need] = clamp(pet[need] - DECAY_PER_HOUR[need] * hours);
  }

  // Trứng nguội dần nếu bỏ quên.
  next.warmth = clamp((pet.warmth ?? 60) - WARMTH_DECAY_PER_HOUR * hours);

  // Nhịn quá lâu thì bị bẩn — nhẹ nhàng, không trừ điểm chăm sóc.
  if (next.bladder === 0 && pet.bladder > 0) {
    next.clean = clamp(next.clean - 25);
  }
  return next;
}

export interface ActionResult {
  pet: PetState;
  /** Thú vừa lên giai đoạn mới hay chưa. */
  grewUp: boolean;
}

export function applyAction(pet: PetState, action: Pick<PetAction, 'effects' | 'carePoints'>): ActionResult {
  const before = stageOf(pet.carePoints);
  const next: PetState = { ...pet, carePoints: pet.carePoints + action.carePoints };

  for (const [need, delta] of Object.entries(action.effects) as [
    (typeof NEEDS)[number],
    number,
  ][]) {
    // Giá trị >= 100 nghĩa là "đổ đầy", còn lại là cộng/trừ tương đối.
    next[need] = delta >= 100 ? 100 : clamp(pet[need] + delta);
  }

  return { pet: next, grewUp: stageOf(next.carePoints) > before };
}

export function canFeed(pet: PetState, vocabId: string): boolean {
  return (pet.food[vocabId] ?? 0) > 0;
}

export function applyFeed(pet: PetState, item: FoodItem): ActionResult {
  if (!canFeed(pet, item.vocabId)) return { pet, grewUp: false };
  const before = stageOf(pet.carePoints);
  const next: PetState = {
    ...pet,
    carePoints: pet.carePoints + 3,
    hunger: clamp(pet.hunger + item.nutrition),
    happy: clamp(pet.happy + 4 + (item.happyBonus ?? 0)),
    bladder: clamp(pet.bladder - 12),
    food: { ...pet.food, [item.vocabId]: (pet.food[item.vocabId] ?? 0) - 1 },
  };
  return { pet: next, grewUp: stageOf(next.carePoints) > before };
}

export function addFood(pet: PetState, vocabId: string, qty = 1): PetState {
  return { ...pet, food: { ...pet.food, [vocabId]: (pet.food[vocabId] ?? 0) + qty } };
}

/** Chỉ số thấp nhất đang cần chú ý, hoặc null nếu thú đang ổn. */
export function neediest(pet: PetState): { need: (typeof NEEDS)[number]; value: number } | null {
  let worst: { need: (typeof NEEDS)[number]; value: number } | null = null;
  for (const need of NEEDS) {
    if (pet[need] >= 40) continue;
    if (!worst || pet[need] < worst.value) worst = { need, value: pet[need] };
  }
  return worst;
}

/** Tâm trạng chung, dùng để chọn biểu cảm. */
export function mood(pet: PetState): 'happy' | 'ok' | 'sad' {
  const avg = NEEDS.reduce((s, n) => s + pet[n], 0) / NEEDS.length;
  if (avg >= 70) return 'happy';
  if (avg >= 40) return 'ok';
  return 'sad';
}

/** Còn bao nhiêu điểm chăm sóc nữa thì lên giai đoạn kế. */
export function toNextStage(carePoints: number): { need: number; next: number } | null {
  const stage = stageOf(carePoints);
  if (stage >= STAGE_THRESHOLDS.length - 1) return null;
  const target = STAGE_THRESHOLDS[stage + 1];
  return { need: target - carePoints, next: stage + 1 };
}

/**
 * Cửa hàng đồ ăn = đồ chuyên cho thú + từ vựng chủ đề Food — mua và cho ăn cũng
 * là học từ. Với từ vựng, giá và độ no suy từ cấp độ: từ càng nâng cao thì càng
 * đắt và càng no.
 */
export function foodShop(topics: Topic[]): FoodItem[] {
  const topic = topics.find((t) => t.id === 'food');
  const fromVocab: FoodItem[] = (topic?.vocab ?? []).map((v) => {
    const tier = v.levels.includes('level1') ? 1 : v.levels.includes('level2') ? 2 : 3;
    return {
      vocabId: v.id,
      word: v.word,
      meaningVi: v.meaningVi,
      emoji: v.emoji,
      sentence: v.sentence,
      cost: tier,
      nutrition: 12 + tier * 6,
      category: FOOD_CATEGORY_BY_ID[v.id] ?? 'main',
      happyBonus: 0,
    };
  });
  return [...PET_TREATS, ...fromVocab];
}

/** Gom cửa hàng theo nhóm, bỏ nhóm rỗng. */
export function foodByCategory(items: FoodItem[]): { id: FoodCategory; label: string; emoji: string; items: FoodItem[] }[] {
  return FOOD_CATEGORIES.map((c) => ({
    id: c.id,
    label: c.label,
    emoji: c.emoji,
    items: items.filter((i) => i.category === c.id),
  })).filter((g) => g.items.length > 0);
}

/* ----------------------- Giai đoạn trứng ----------------------- */

export function isEgg(pet: PetState): boolean {
  return stageOf(pet.carePoints) === 0;
}

/** Còn bao nhiêu giây nữa mới được ủ tiếp. 0 nghĩa là ủ được ngay. */
export function incubateCooldown(pet: PetState, now: Date = new Date()): number {
  if (!pet.lastIncubated) return 0;
  const elapsed = (now.getTime() - new Date(pet.lastIncubated).getTime()) / 1000;
  if (!Number.isFinite(elapsed) || elapsed < 0) return 0;
  return Math.max(0, Math.ceil(INCUBATE_COOLDOWN_SEC - elapsed));
}

export function canIncubate(pet: PetState, now: Date = new Date()): boolean {
  return isEgg(pet) && incubateCooldown(pet, now) === 0;
}

export interface IncubateResult extends ActionResult {
  /** Đã hết thời gian chờ nên không làm gì. */
  tooSoon: boolean;
  hatched: boolean;
}

/**
 * Ủ ấm trứng. Có thời gian chờ giữa hai lần để việc ấp ra việc ấp —
 * bấm liên tục không nở ngay được.
 */
export function incubate(pet: PetState, now: Date = new Date()): IncubateResult {
  if (!isEgg(pet)) return { pet, grewUp: false, tooSoon: false, hatched: false };
  if (incubateCooldown(pet, now) > 0) {
    return { pet, grewUp: false, tooSoon: true, hatched: false };
  }
  const next: PetState = {
    ...pet,
    carePoints: pet.carePoints + INCUBATE_POINTS,
    warmth: 100,
    happy: clamp(pet.happy + 2),
    lastIncubated: now.toISOString(),
  };
  const hatched = next.carePoints >= HATCH_AT;
  return { pet: next, grewUp: hatched, tooSoon: false, hatched };
}

/** Tiến độ ấp, 0 đến 1 — dùng để vẽ thanh tiến trình và làm trứng nứt dần. */
export function hatchProgress(pet: PetState): number {
  return Math.min(1, pet.carePoints / HATCH_AT);
}

/** Số lần ủ còn lại ước tính. */
export function incubationsLeft(pet: PetState): number {
  return Math.max(0, Math.ceil((HATCH_AT - pet.carePoints) / INCUBATE_POINTS));
}
