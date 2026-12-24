import { accessories } from '../data/rewards';
import type { AccessorySlot, PetAccessory, PetState } from '../types';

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

/**
 * Bản cũ có lỗi: mua phụ kiện thì trừ sao nhưng chỉ ghi vào `petAccessories`, con thú
 * không nhận được. Món nào còn sót trong danh sách đó thì trả lại cho thú.
 */
export function recoverAccessories(pet: PetState, bought: string[]): PetState {
  const lost = bought.filter((id) => byId.has(id) && !pet.accessories.includes(id));
  return lost.length ? { ...pet, accessories: [...pet.accessories, ...lost] } : pet;
}
