import { LESSONS } from '../data/lessons';
import { PET_SPECIES, newPet } from '../data/pet';
import { DECOR } from '../data/petDecor';
import { PET_ITEMS } from '../data/petItems';
import { freshProgress } from '../hooks/useProgress';
import { withPets } from './petCollection';
import type { ExamResult, PetDecor, PetState, UserProgress } from '../types';

/**
 * Hồ sơ thử nghiệm cho người lớn xem trước nội dung.
 *
 * Vì sao cần: muốn xem con kỳ lân hay bài cấp 3 thì phải chơi hàng giờ mới tới.
 * Hồ sơ này mở sẵn mọi thứ để bố mẹ kiểm tra trong một phút — và vì nó là MỘT
 * HỒ SƠ RIÊNG, tiến độ thật của bé không bị đụng tới.
 */

/** Tên hồ sơ thử nghiệm — dùng lại đúng hồ sơ này thay vì đẻ thêm mỗi lần bấm. */
export const DEMO_NAME = 'Thử nghiệm ⭐';

/** Đủ để mở mọi loài thú (loài đắt nhất cần 80) và mua thoải mái đồ ăn. */
export const DEMO_STARS = 999;

/** Vài con nuôi sẵn ở các giai đoạn khác nhau để nhìn thấy ngay thú lớn lên thế nào. */
const SHOWCASE: Array<[string, number]> = [
  ['cat', 220],
  ['dog', 90],
  ['panda', 30],
  ['unicorn', 0],
];

export function demoProgress(): UserProgress {
  const base = freshProgress();

  // Mọi bài học đánh dấu xong hết -> mở các loài cần "học xong N bài".
  const lessonSteps: Record<string, string[]> = {};
  for (const l of Object.values(LESSONS).flat()) lessonSteps[l.id] = [...l.steps];

  // Vài kết quả làm đề để mở loài cần "làm N lần đề".
  const examHistory: ExamResult[] = [1, 2, 3].map((n) => ({
    examId: `demo-${n}`,
    title: `Bài kiểm tra thử ${n}`,
    kind: 'listening',
    score: 4,
    total: 4,
    level: 'level1',
    stars: 3,
    takenAt: new Date(Date.now() - n * 86_400_000).toISOString(),
  }));

  const pets: PetState[] = SHOWCASE.map(([species, carePoints]) => {
    const sp = PET_SPECIES.find((x) => x.id === species)!;
    return { ...newPet(species, sp.nameVi), carePoints };
  });

  const progress: UserProgress = {
    ...base,
    stars: DEMO_STARS,
    level: 'level3',
    highestUnlocked: 'level3',
    streakDays: 7,
    lessonSteps: lessonSteps as UserProgress['lessonSteps'],
    examHistory,
    petItems: PET_ITEMS.map((i) => i.id),
    // Có sẵn mọi món; đồ riêng của từng phòng bày luôn để thấy ngay ngôi nhà đầy đủ.
    petDecor: {
      owned: DECOR.map((d) => d.id),
      placed: DECOR.reduce<PetDecor['placed']>((all, d) => {
        if (d.room) all[d.room] = { [d.slot]: d.id, ...all[d.room] };
        return all;
      }, {}),
    },
  };

  return withPets(progress, pets, 'cat');
}
