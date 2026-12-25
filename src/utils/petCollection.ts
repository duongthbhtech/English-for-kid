import { LESSONS } from '../data/lessons';
import { PET_SPECIES, newPet, speciesOf } from '../data/pet';
import { sharedWardrobe, shareWardrobe } from './petWearing';
import type { PetSpecies, PetState, UserProgress } from '../types';

/**
 * Bộ sưu tập thú.
 *
 * Quy ước quan trọng: MỖI LOÀI CHỈ MỘT CON, nên id của con thú chính là id loài.
 * Nhờ vậy không cần sinh id riêng, không có chuyện hai con trùng id, và "bảng thú"
 * với "đàn thú" là cùng một danh sách nhìn từ hai phía.
 *
 * `progress.pets` là danh sách thật (gồm cả con đang bế). `progress.pet` được giữ
 * lại như một BẢN SAO của con đang bế, vì màn phòng thú, chỗ mua đồ ăn, bản sao lưu
 * và hàm trộn dữ liệu hai máy đều đang đọc trường đó. Mọi thay đổi phải đi qua
 * `withPets` để hai bên không bao giờ lệch nhau.
 */

export function allPets(progress: UserProgress): PetState[] {
  if (progress.pets?.length) return progress.pets;
  return progress.pet ? [progress.pet] : [];
}

export function activeSpeciesId(progress: UserProgress): string {
  const pets = allPets(progress);
  const wanted = progress.activePet ?? progress.pet?.species;
  if (wanted && pets.some((p) => p.species === wanted)) return wanted;
  return pets[0]?.species ?? PET_SPECIES[0].id;
}

export function activePet(progress: UserProgress): PetState | undefined {
  const id = activeSpeciesId(progress);
  return allPets(progress).find((p) => p.species === id);
}

export function hasPet(progress: UserProgress, speciesId: string): boolean {
  return allPets(progress).some((p) => p.species === speciesId);
}

/** Lối đi DUY NHẤT để ghi lại đàn thú — giữ `pet`, `petName` khớp con đang bế, và chia tủ đồ chung cho cả đàn. */
export function withPets(progress: UserProgress, list: PetState[], activeId: string): UserProgress {
  const wardrobe = sharedWardrobe(progress.petAccessories, list);
  const pets = list.map((p) => shareWardrobe(p, wardrobe));
  const active = pets.find((p) => p.species === activeId) ?? pets[0];
  return {
    ...progress,
    pets,
    activePet: active?.species ?? activeId,
    pet: active,
    petName: active?.name ?? progress.petName,
    petAccessories: wardrobe,
  };
}

/** Thay con đang bế bằng bản mới (sau khi cho ăn, tắm…). */
export function withActivePet(progress: UserProgress, next: PetState): UserProgress {
  const pets = allPets(progress);
  const i = pets.findIndex((p) => p.species === next.species);
  const merged = i >= 0 ? pets.map((p, n) => (n === i ? next : p)) : [...pets, next];
  return withPets(progress, merged, next.species);
}

/** Đổi sang bế con khác trong đàn. */
export function switchTo(progress: UserProgress, speciesId: string): UserProgress {
  if (!hasPet(progress, speciesId)) return progress;
  return withPets(progress, allPets(progress), speciesId);
}

/**
 * Nhận trứng của một loài mới và bế luôn con đó.
 * Đã có con của loài này, hoặc loài chưa mở khoá, thì không làm gì.
 */
export function adoptEgg(progress: UserProgress, speciesId: string): UserProgress {
  const sp = PET_SPECIES.find((s) => s.id === speciesId);
  if (!sp || hasPet(progress, speciesId) || !unlockState(sp, progress).open) return progress;
  const egg = newPet(speciesId, sp.nameVi);
  return withPets(progress, [...allPets(progress), egg], speciesId);
}

/**
 * Các con KHÔNG được bế vẫn lớn, nhưng chậm: mỗi lần bé chăm con đang bế, cả đàn
 * được chia một phần tư số điểm đó. Cố ý không để chúng đói hay bẩn đi — bé bỏ quên
 * một con vì đang nuôi con khác không phải là lỗi của bé.
 */
export const IDLE_SHARE = 0.25;

export function shareCare(pets: PetState[], activeId: string, earned: number): PetState[] {
  const share = Math.floor(earned * IDLE_SHARE);
  if (share <= 0) return pets;
  return pets.map((p) => (p.species === activeId ? p : { ...p, carePoints: p.carePoints + share }));
}

/* ----------------------- Mở khoá bằng việc học ----------------------- */

function lessonsDone(progress: UserProgress): number {
  const all = Object.values(LESSONS).flat();
  return all.filter((l) => {
    const done = progress.lessonSteps?.[l.id] ?? [];
    return l.steps.every((g) => done.includes(g));
  }).length;
}

export interface UnlockState {
  open: boolean;
  /** Bé đang có bao nhiêu. */
  have: number;
  /** Cần bao nhiêu. */
  need: number;
  /** Câu hiện cho bé, ví dụ "Cần 20 ngôi sao". */
  labelVi: string;
}

export function unlockState(sp: PetSpecies, progress: UserProgress): UnlockState {
  const u = sp.unlock;
  if (u.kind === 'free') return { open: true, have: 0, need: 0, labelVi: 'Có sẵn' };

  const have =
    u.kind === 'stars' ? progress.stars
    : u.kind === 'lessons' ? lessonsDone(progress)
    : (progress.examHistory?.length ?? 0);

  const labelVi =
    u.kind === 'stars' ? `Cần ${u.n} ngôi sao`
    : u.kind === 'lessons' ? `Cần học xong ${u.n} bài`
    : `Cần làm ${u.n} lần đề hoặc bài nghe`;

  return { open: have >= u.n, have, need: u.n, labelVi };
}

/** Loài vừa đủ điều kiện mà bé chưa nhận trứng — dùng để nhắc bé vào bảng thú. */
export function newlyAvailable(progress: UserProgress): PetSpecies[] {
  return PET_SPECIES.filter((sp) => !hasPet(progress, sp.id) && unlockState(sp, progress).open);
}

export { speciesOf };
