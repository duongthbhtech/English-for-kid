import { ACCESSORY_SLOTS, accessories } from '../data/rewards';
import type { AccessorySlot, CostumeSet, PetAccessory, PetState } from '../types';

const byId = new Map(accessories.map((a) => [a.id, a]));

/** id món đang mặc ở từng vị trí. */
export type Outfit = Partial<Record<AccessorySlot, string>>;

/**
 * Thú đang mặc gì. Hồ sơ cũ chưa có `worn` thì mặc món mua sau cùng của mỗi vị trí.
 * `worn[slot] === null` nghĩa là bé chủ động cởi ra.
 */
export function outfitOf(pet: PetState): Outfit {
  const out: Outfit = {};
  for (const id of pet.accessories) {
    const a = byId.get(id);
    if (a) out[a.slot] = id;
  }
  for (const [slot, id] of Object.entries(pet.worn ?? {}) as [AccessorySlot, string | null][]) {
    if (id === null) delete out[slot];
    else if (pet.accessories.includes(id)) out[slot] = id;
  }
  return out;
}

/**
 * Tủ đồ chung của cả đàn: mua một lần, con nào cũng mặc được, mỗi con tự chọn đồ riêng.
 *
 * `petAccessories` là tủ đồ; mỗi con giữ một bản sao trong `accessories` để máy còn chạy
 * bản cũ đồng bộ về không làm mất đồ. Tủ chỉ thêm, không bao giờ bớt.
 */
export function sharedWardrobe(bought: string[], pets: PetState[]): string[] {
  return [...new Set([...pets.flatMap((p) => p.accessories), ...bought])].filter((id) => byId.has(id));
}

/**
 * Đưa tủ chung cho một con mà KHÔNG đổi bộ đang mặc: chốt lại từng vị trí trước, không thì
 * mua mũ cho cún là cả đàn tự đội theo.
 */
export function shareWardrobe(pet: PetState, wardrobe: string[]): PetState {
  if (wardrobe.every((id) => pet.accessories.includes(id))) return pet;
  const wearing = outfitOf(pet);
  const worn = Object.fromEntries(ACCESSORY_SLOTS.map((s) => [s.id, wearing[s.id] ?? null]));
  return { ...pet, accessories: wardrobe, worn };
}

/** Nhận món mới và mặc luôn — bé mua xong phải thấy ngay trên người thú. */
export function giveAccessory(pet: PetState, id: string): PetState {
  const a = byId.get(id);
  if (!a) return pet;
  return {
    ...pet,
    accessories: pet.accessories.includes(id) ? pet.accessories : [...pet.accessories, id],
    worn: { ...pet.worn, [a.slot]: id },
  };
}

/** Bấm vào món đã có: đang mặc thì cởi, chưa mặc thì mặc. */
export function toggleWear(pet: PetState, a: PetAccessory): PetState {
  const wearing = outfitOf(pet)[a.slot] === a.id;
  return { ...pet, worn: { ...pet.worn, [a.slot]: wearing ? null : a.id } };
}

/** Đang mặc đúng bộ này: đủ những món đã có và không lẫn món bộ khác (không tính hào quang). */
export function wearingSet(pet: PetState, set: CostumeSet): boolean {
  const outfit = outfitOf(pet);
  const wearing = Object.entries(outfit).filter(([slot]) => slot !== 'aura').map(([, id]) => id);
  const owned = set.items.filter((id) => pet.accessories.includes(id));
  return owned.length > 0 && owned.every((id) => wearing.includes(id)) && wearing.length === owned.length;
}

/**
 * Mặc cả bộ (những món đã mua). Món của bộ khác thì cởi ra cho khỏi lẫn, riêng hào quang
 * giữ nguyên vì nó không thuộc bộ nào. Đang mặc đủ rồi thì bấm lần nữa là cởi cả bộ.
 */
export function toggleSet(pet: PetState, set: CostumeSet): PetState {
  const off = wearingSet(pet, set);
  const worn: PetState['worn'] = { ...pet.worn };
  for (const { id } of ACCESSORY_SLOTS) if (id !== 'aura') worn[id] = null;
  if (!off) {
    for (const id of set.items) {
      const a = byId.get(id);
      if (a && pet.accessories.includes(id)) worn[a.slot] = id;
    }
  }
  return { ...pet, worn };
}

/**
 * Bản cũ có lỗi: mua phụ kiện thì trừ sao nhưng chỉ ghi vào `petAccessories`, con thú
 * không nhận được. Món nào còn sót trong danh sách đó thì trả lại cho thú.
 */
export function recoverAccessories(pet: PetState, bought: string[]): PetState {
  const lost = bought.filter((id) => byId.has(id) && !pet.accessories.includes(id));
  return lost.length ? { ...pet, accessories: [...pet.accessories, ...lost] } : pet;
}
