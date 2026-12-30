import { LEVELS } from '../data/levels';
import type { ArcadeGameId, GameId, PetDecor, PetState, SkillLevel, UserProgress } from '../types';

/**
 * Gộp tiến độ của cùng một bé từ hai máy.
 *
 * Không dùng "bản mới ghi đè bản cũ": nếu bé chơi ở nhà rồi chơi ở cơ quan thì
 * kiểu đó sẽ xoá mất một bên. Thay vào đó gộp theo từng trường, luôn chọn
 * hướng có lợi cho bé:
 *   - completedGames: hợp của hai bên (chơi xong ở máy nào cũng tính)
 *   - lessonSteps: hợp của hai bên theo từng bài, để bài đã mở không bị khoá lại
 *   - stars / streak / cấp đã mở / sticker / phụ kiện / đồ trong phòng thú / đồ trang trí: lấy mức cao hơn
 *   - tranh tô màu: hợp của hai bên, cùng một tranh thì lấy bản mới hơn
 *   - khu trò chơi: mỗi game lấy số sao cao hơn
 *   - câu lạc bộ bóng đá: lấy nguyên bản được chơi sau cùng
 *   - examHistory: trộn rồi bỏ trùng theo thời điểm làm bài
 *   - level đang chọn, tên thú cưng, avatar: lấy của bản ghi mới hơn
 *   - thú cưng: điểm chăm sóc lấy mức cao hơn, đồ ăn trong tủ lấy số nhiều hơn,
 *     còn chỉ số hiện tại thì theo bản ghi mới hơn (chúng hao theo thời gian)
 */
export function mergeProgress(
  a: UserProgress,
  b: UserProgress,
  opts: { aNewer: boolean } = { aNewer: true },
): UserProgress {
  const newer = opts.aNewer ? a : b;
  const older = opts.aNewer ? b : a;

  const completedGames: UserProgress['completedGames'] = {};
  for (const level of LEVELS as SkillLevel[]) {
    const topics = new Set([
      ...Object.keys(a.completedGames[level] ?? {}),
      ...Object.keys(b.completedGames[level] ?? {}),
    ]);
    if (!topics.size) continue;
    const merged: Record<string, GameId[]> = {};
    for (const topicId of topics) {
      merged[topicId] = [
        ...new Set([
          ...(a.completedGames[level]?.[topicId] ?? []),
          ...(b.completedGames[level]?.[topicId] ?? []),
        ]),
      ];
    }
    completedGames[level] = merged;
  }

  const lessonSteps: NonNullable<UserProgress['lessonSteps']> = { ...a.lessonSteps };
  for (const [lessonId, steps] of Object.entries(b.lessonSteps ?? {})) {
    lessonSteps[lessonId] = [...new Set([...(lessonSteps[lessonId] ?? []), ...steps])];
  }

  const history = [...(a.examHistory ?? []), ...(b.examHistory ?? [])];
  const seen = new Set<string>();
  const examHistory = history
    .filter((r) => {
      const key = `${r.examId}|${r.takenAt}|${r.score}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((x, y) => y.takenAt.localeCompare(x.takenAt))
    .slice(0, 30);

  const highestRank = Math.max(LEVELS.indexOf(a.highestUnlocked), LEVELS.indexOf(b.highestUnlocked));

  const pet = mergePet(newer.pet, older.pet);
  const pets = mergePets(newer, older);
  const activePet = newer.activePet ?? pet?.species;

  return {
    ...newer,
    pet,
    pets,
    activePet,
    // Sao là tổng công sức, không phải trạng thái — lấy mức cao hơn để không ai mất sao.
    stars: Math.max(a.stars, b.stars),
    streakDays: Math.max(a.streakDays, b.streakDays),
    lastPlayedDate: a.lastPlayedDate > b.lastPlayedDate ? a.lastPlayedDate : b.lastPlayedDate,
    highestUnlocked: LEVELS[Math.max(0, highestRank)],
    completedGames,
    lessonSteps,
    unlockedStickers: [...new Set([...a.unlockedStickers, ...b.unlockedStickers])],
    petAccessories: [...new Set([...a.petAccessories, ...b.petAccessories])],
    ...((a.petItems || b.petItems) && { petItems: [...new Set([...(a.petItems ?? []), ...(b.petItems ?? [])])] }),
    ...((a.petDecor || b.petDecor) && { petDecor: mergeDecor(newer.petDecor, older.petDecor) }),
    petName: newer.petName || older.petName,
    avatar: newer.avatar || older.avatar,
    examHistory,
    ...((a.coloring || b.coloring) && {
      coloring: {
        fills: { ...older.coloring?.fills, ...newer.coloring?.fills },
        done: [...new Set([...(a.coloring?.done ?? []), ...(b.coloring?.done ?? [])])],
      },
    }),
    ...((a.arcade || b.arcade) && { arcade: mergeArcade(a.arcade, b.arcade) }),
    // Không gộp từng phần: xu, cầu thủ và bảng xếp hạng phải khớp nhau.
    ...((a.club || b.club) && { club: (newer.club?.updatedAt ?? -1) >= (older.club?.updatedAt ?? -1) ? newer.club : older.club }),
  };
}

/** Đồ đã mua lấy hợp hai bên; mỗi chỗ bày theo máy mới hơn, chỗ nào máy mới chưa đụng tới thì giữ của máy cũ. */
function mergeDecor(newer?: PetDecor, older?: PetDecor): PetDecor {
  const placed: PetDecor['placed'] = { ...older?.placed };
  for (const [room, slots] of Object.entries(newer?.placed ?? {})) placed[room] = { ...placed[room], ...slots };
  return { owned: [...new Set([...(newer?.owned ?? []), ...(older?.owned ?? [])])], placed };
}

function mergeArcade(a: UserProgress['arcade'] = {}, b: UserProgress['arcade'] = {}): UserProgress['arcade'] {
  const out = { ...a };
  for (const [id, best] of Object.entries(b) as [ArcadeGameId, number][]) out[id] = Math.max(best, out[id] ?? 0);
  return out;
}

/**
 * Gộp đàn thú hai máy: lấy hợp của các loài, loài nào có ở cả hai thì gộp từng con.
 * Nuôi thêm một con ở máy bảng rồi mở điện thoại ra là con đó vẫn còn.
 */
function mergePets(newer: UserProgress, older: UserProgress): PetState[] {
  const byId = new Map<string, PetState>();
  for (const pt of older.pets ?? (older.pet ? [older.pet] : [])) byId.set(pt.species, pt);
  for (const pt of newer.pets ?? (newer.pet ? [newer.pet] : [])) {
    const was = byId.get(pt.species);
    byId.set(pt.species, was ? mergePet(pt, was)! : pt);
  }
  return [...byId.values()];
}

function mergePet(newer?: PetState, older?: PetState): PetState | undefined {
  if (!newer) return older;
  if (!older) return newer;
  const food: Record<string, number> = { ...older.food };
  for (const [id, qty] of Object.entries(newer.food)) {
    food[id] = Math.max(qty, older.food[id] ?? 0);
  }
  return {
    ...newer,
    // Công chăm sóc không được mất khi chơi ở hai máy.
    carePoints: Math.max(newer.carePoints, older.carePoints),
    bornAt: newer.bornAt < older.bornAt ? newer.bornAt : older.bornAt,
    food,
    accessories: [...new Set([...newer.accessories, ...older.accessories])],
  };
}
