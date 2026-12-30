import { useCallback, useEffect, useMemo, useState } from 'react';
import { LEVELS, TOPICS_TO_UNLOCK_NEXT, gamesForLevel, levelRank, nextLevel } from '../data/levels';
import { newPet } from '../data/pet';
import { ownsDecor, toggleDecor, type DecorItem, type HomeRoom } from '../data/petDecor';
import { applyDecay } from '../utils/petLogic';
import { activeSpeciesId, adoptEgg, allPets, shareCare, switchTo, withActivePet, withPets } from '../utils/petCollection';
import { giveAccessory, recoverAccessories } from '../utils/petWearing';
import { COLORING_STARS, type ColoringMode } from '../data/coloring';
import { mergeProgress } from '../utils/mergeProgress';
import { keepIfSame, onSynced } from '../utils/syncEvent';
import { starsForExam } from '../utils/examGrader';
import type { ArcadeGameId, ClubState, ExamKind, GameId, Lesson, PetState, SkillLevel, UserProgress } from '../types';

const KEY_PREFIX = 'kea.progress.v2.';

function storageKey(accountId: string): string {
  return `${KEY_PREFIX}${accountId}`;
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(fromIso: string, toIso: string): number {
  const a = new Date(`${fromIso}T00:00:00`).getTime();
  const b = new Date(`${toIso}T00:00:00`).getTime();
  return Math.round((b - a) / 86_400_000);
}

export const defaultProgress: UserProgress = {
  level: 'level1',
  highestUnlocked: 'level1',
  avatar: '🦊',
  stars: 0,
  streakDays: 0,
  lastPlayedDate: '',
  completedGames: {},
  unlockedStickers: [],
  petName: 'Bông',
  petAccessories: [],
  examHistory: [],
  lessonSteps: {},
};

/**
 * v1 stored `completedGames` as topicId -> games with no tier, so a game cleared at
 * level1 wrongly showed as done at level3. Old saves are folded into whatever tier
 * the child was on when the data was written.
 */
function migrate(raw: Partial<UserProgress> & { completedGames?: unknown }): UserProgress {
  const merged = { ...defaultProgress, ...raw } as UserProgress;
  const cg = raw.completedGames as Record<string, unknown> | undefined;
  const isLegacy = cg && Object.values(cg).some((v) => Array.isArray(v));
  if (isLegacy) {
    const tier = merged.level ?? 'level1';
    merged.completedGames = { [tier]: cg as Record<string, GameId[]> };
  }
  if (!merged.highestUnlocked || levelRank(merged.highestUnlocked) < levelRank(merged.level)) {
    merged.highestUnlocked = merged.level;
  }
  // Bản cũ chỉ có petName + petAccessories; dựng thú cưng đầy đủ từ đó,
  // giữ nguyên tên và phụ kiện bé đã mua.
  if (!merged.pet) {
    merged.pet = {
      ...newPet('dog', merged.petName || 'Bông'),
      accessories: merged.petAccessories ?? [],
    };
  }
  merged.pet = migrateFoodAccessories(merged.pet);

  // Bản cũ chỉ nuôi một con: đưa nó vào đàn làm con đầu tiên.
  const base = (merged.pets?.length ? merged.pets : [merged.pet]).map(migrateFoodAccessories);

  // `pet` là bản sao của con đang bế, và khi đọc lại từ đĩa thì nó được tin hơn:
  // bản sao lưu đời cũ chỉ có `pet`, và dữ liệu sửa tay (test, trang quản trị) cũng
  // chỉ sửa `pet`. Lấy nó đè lên đúng con cùng loài trong đàn.
  const mirror = merged.pet;
  const pets = base.some((x) => x.species === mirror.species)
    ? base.map((x) => (x.species === mirror.species ? mirror : x))
    : [...base, mirror];
  const activeId = activeSpeciesId({ ...merged, pets });

  // Chỉ con ĐANG BẾ mới hao hụt theo thời gian. Các con ở chuồng giữ nguyên:
  // bé bỏ quên một con vì đang nuôi con khác thì không đáng bị phạt.
  const decayed = pets.map((pt) => (pt.species === activeId ? applyDecay(pt) : pt));
  const bought = merged.petAccessories ?? [];
  const recovered = decayed.map((pt) => (pt.species === activeId ? recoverAccessories(pt, bought) : pt));
  return withPets(merged, recovered, activeId);
}

/**
 * Trước đây xương / cà rốt / bánh cupcake là "phụ kiện slot food" — sai chỗ, vì
 * giờ đồ ăn đã thành hệ riêng. Đổi những món đã mua thành phần ăn tương ứng bỏ
 * vào tủ lạnh, để số sao bé từng bỏ ra không mất trắng.
 */
const OLD_FOOD_ACCESSORIES: Record<string, string> = {
  bone: 'treat-bone',
  carrot: 'fo-carrot',
  cupcake: 'treat-biscuit',
};

function migrateFoodAccessories(pet: PetState): PetState {
  const stale = pet.accessories.filter((id) => id in OLD_FOOD_ACCESSORIES);
  if (!stale.length) return pet;
  const food = { ...pet.food };
  for (const id of stale) {
    const foodId = OLD_FOOD_ACCESSORIES[id];
    food[foodId] = (food[foodId] ?? 0) + 1;
  }
  return {
    ...pet,
    accessories: pet.accessories.filter((id) => !(id in OLD_FOOD_ACCESSORIES)),
    food,
  };
}

export function loadProgressFor(accountId: string): UserProgress {
  // Luôn đi qua migrate, kể cả khi chưa có dữ liệu: nhờ vậy mọi hồ sơ chắc chắn
  // có thú cưng, không màn hình nào phải tự đoán trường này.
  try {
    const raw = localStorage.getItem(storageKey(accountId));
    return migrate(raw ? (JSON.parse(raw) as Partial<UserProgress>) : {});
  } catch {
    return migrate({});
  }
}

/** Hồ sơ trống nhưng đã đủ trường — dùng cho reset và cho test. */
export function freshProgress(): UserProgress {
  return migrate({});
}

/* ---------------------- Lộ trình bài học ---------------------- */

export function lessonStepsDone(progress: UserProgress, lessonId: string): GameId[] {
  return progress.lessonSteps?.[lessonId] ?? [];
}

export function isLessonDone(progress: UserProgress, lesson: Lesson): boolean {
  const done = lessonStepsDone(progress, lesson.id);
  return lesson.steps.every((g) => done.includes(g));
}

/** Bài 1 luôn mở; bài sau mở khi bài ngay trước đã xong hết ba bước. */
export function isLessonUnlocked(progress: UserProgress, lesson: Lesson, all: Lesson[]): boolean {
  if (lesson.index <= 1) return true;
  const prev = all.find((l) => l.index === lesson.index - 1);
  return prev ? isLessonDone(progress, prev) : true;
}

export function lessonsCompleted(progress: UserProgress, all: Lesson[]): number {
  return all.filter((l) => isLessonDone(progress, l)).length;
}

export function gamesDoneAt(progress: UserProgress, level: SkillLevel, topicId: string): GameId[] {
  return progress.completedGames[level]?.[topicId] ?? [];
}

/** Topics where every game of that tier is finished. */
export function topicsClearedAt(progress: UserProgress, level: SkillLevel): number {
  const required = gamesForLevel(level);
  const perTopic = progress.completedGames[level] ?? {};
  return Object.values(perTopic).filter((done) => required.every((g) => done.includes(g))).length;
}

export function useProgress(accountId: string) {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgressFor(accountId));
  const [muted, setMuted] = useState<boolean>(() => localStorage.getItem('kea.muted') === '1');
  const [justUnlocked, setJustUnlocked] = useState<SkillLevel | null>(null);

  // Switching profile loads that child's own save file.
  useEffect(() => {
    setProgress(loadProgressFor(accountId));
  }, [accountId]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey(accountId), JSON.stringify(progress));
    } catch {
      /* private mode: progress stays in memory only */
    }
  }, [progress, accountId]);

  // Máy khác vừa chơi thì cập nhật ngay, không thì lần lưu kế tiếp ở đây sẽ đè bản cũ lên.
  useEffect(
    () => onSynced(() => setProgress((p) => keepIfSame(p, mergeProgress(p, loadProgressFor(accountId))))),
    [accountId],
  );

  useEffect(() => {
    localStorage.setItem('kea.muted', muted ? '1' : '0');
  }, [muted]);

  const unlockedLevels = useMemo(
    () => LEVELS.filter((l) => levelRank(l) <= levelRank(progress.highestUnlocked)),
    [progress.highestUnlocked],
  );

  const touchStreak = useCallback(() => {
    setProgress((p) => {
      const today = todayKey();
      if (p.lastPlayedDate === today) return p;
      const gap = p.lastPlayedDate ? daysBetween(p.lastPlayedDate, today) : 99;
      return { ...p, lastPlayedDate: today, streakDays: gap === 1 ? p.streakDays + 1 : 1 };
    });
  }, []);

  const setLevel = useCallback((level: SkillLevel) => setProgress((p) => ({ ...p, level })), []);
  const setAvatar = useCallback((avatar: string) => setProgress((p) => ({ ...p, avatar })), []);
  const setPetName = useCallback((petName: string) => setProgress((p) => ({ ...p, petName })), []);

  const completeGame = useCallback(
    (topicId: string, gameId: GameId, starsEarned: number) => {
      const tier = progress.level;
      const perTopic = progress.completedGames[tier] ?? {};
      const done = perTopic[topicId] ?? [];
      const isFirstTime = !done.includes(gameId);

      const next: UserProgress = {
        ...progress,
        stars: progress.stars + starsEarned,
        completedGames: isFirstTime
          ? { ...progress.completedGames, [tier]: { ...perTopic, [topicId]: [...done, gameId] } }
          : progress.completedGames,
      };

      // Phá đảo đủ số chủ đề ở cấp này thì mở cấp kế tiếp.
      const after = nextLevel(tier);
      const earnsNext =
        after !== null &&
        levelRank(progress.highestUnlocked) <= levelRank(tier) &&
        topicsClearedAt(next, tier) >= TOPICS_TO_UNLOCK_NEXT;
      if (earnsNext && after) next.highestUnlocked = after;

      setProgress(next);
      // Đặt ngoài hàm cập nhật: side effect bên trong updater sẽ chạy hai lần ở StrictMode.
      if (earnsNext && after) setJustUnlocked(after);
      touchStreak();
    },
    [progress, touchStreak],
  );

  /** Ghi điểm một lần làm đề / nghe hiểu và thưởng sao theo tỉ lệ đúng. */
  /**
   * Ghi lại một lần nộp bài. Trước đây mọi đề đều lưu chung id 'exam' nên lịch sử
   * không cho biết bé đã làm đề nào — nay lưu đủ id, tên và loại đề.
   */
  const recordExam = useCallback(
    (entry: { examId: string; title: string; kind: ExamKind; score: number; total: number }) => {
      const earned = starsForExam(entry.score, entry.total);
      setProgress((p) => ({
        ...p,
        stars: p.stars + earned,
        examHistory: [
          { ...entry, level: p.level, stars: earned, takenAt: new Date().toISOString() },
          ...(p.examHistory ?? []),
        ].slice(0, 50),
      }));
      touchStreak();
      return earned;
    },
    [touchStreak],
  );

  /**
   * Phải quyết định dựa trên `progress` của lần render hiện tại rồi mới set state.
   * Nếu đặt cờ bên trong hàm cập nhật thì lúc `return` cờ vẫn là false (React chạy hàm
   * cập nhật sau), khiến màn thú cưng luôn báo "Chưa đủ sao" dù đã mua được.
   */
  /** Ghi nhận xong một bước của bài học. Sao chỉ cộng lần đầu cho mỗi bước. */
  const completeLessonStep = useCallback(
    (lessonId: string, step: GameId, starsEarned: number) => {
      setProgress((p) => {
        const done = p.lessonSteps?.[lessonId] ?? [];
        const first = !done.includes(step);
        return {
          ...p,
          stars: p.stars + starsEarned,
          lessonSteps: first
            ? { ...(p.lessonSteps ?? {}), [lessonId]: [...done, step] }
            : (p.lessonSteps ?? {}),
        };
      });
      touchStreak();
    },
    [touchStreak],
  );

  const buy = useCallback(
    (cost: number, kind: 'sticker' | 'accessory' | 'item', id: string): boolean => {
      const owned =
        kind === 'sticker' ? progress.unlockedStickers
        : kind === 'item' ? (progress.petItems ?? [])
        : (progress.pet?.accessories ?? []);
      if (owned.includes(id) || progress.stars < cost) return false;
      if (kind === 'accessory' && !progress.pet) return false;
      setProgress((p) => {
        const paid = { ...p, stars: p.stars - cost };
        if (kind === 'sticker') return { ...paid, unlockedStickers: [...p.unlockedStickers, id] };
        if (kind === 'item') return { ...paid, petItems: [...(p.petItems ?? []), id] };
        // Con đang bế mặc luôn món mới; withPets lo cất vào tủ chung cho cả đàn.
        return p.pet ? withActivePet(paid, giveAccessory(p.pet, id)) : p;
      });
      return true;
    },
    [progress],
  );

  /** Đồ trang trí: chưa có thì mua rồi bày luôn, có rồi thì bày ra / cất đi. Trả về false khi không đủ sao. */
  const pickDecor = useCallback(
    (item: DecorItem, room: HomeRoom): boolean => {
      const owned = ownsDecor(progress.petDecor, item.id);
      if (!owned && progress.stars < item.cost) return false;
      setProgress((p) => {
        const decor = p.petDecor ?? { owned: [], placed: {} };
        if (ownsDecor(decor, item.id)) return { ...p, petDecor: toggleDecor(decor, room, item) };
        return {
          ...p,
          stars: p.stars - item.cost,
          petDecor: toggleDecor({ ...decor, owned: [...decor.owned, item.id] }, room, item),
        };
      });
      return true;
    },
    [progress],
  );

  /** Ghi đè trạng thái thú cưng (sau khi chăm sóc / cho ăn / mua đồ). */
  const setPet = useCallback((pet: PetState) => {
    setProgress((p) => {
      // Công chăm sóc con đang bế được chia một phần cho cả đàn, nên nuôi con này
      // thì mấy con kia vẫn nhích lên chứ không đứng yên mãi.
      const before = allPets(p).find((x) => x.species === pet.species)?.carePoints ?? pet.carePoints;
      const earned = Math.max(0, pet.carePoints - before);
      const shared = shareCare(allPets(p), pet.species, earned);
      return withPets({ ...p, pets: shared }, shared.map((x) => (x.species === pet.species ? pet : x)), pet.species);
    });
  }, []);

  /** Nhận trứng của một loài vừa mở khoá, rồi bế luôn con đó. */
  const adoptPet = useCallback((speciesId: string) => setProgress((p) => adoptEgg(p, speciesId)), []);

  /** Đổi sang bế một con khác đã có trong đàn. */
  const switchPet = useCallback((speciesId: string) => setProgress((p) => switchTo(p, speciesId)), []);

  /** Mua một phần ăn: trừ sao rồi bỏ vào tủ lạnh. */
  const buyFood = useCallback(
    (vocabId: string, cost: number): boolean => {
      if (!progress.pet || progress.stars < cost) return false;
      const pet = progress.pet;
      setProgress((p) =>
        withActivePet(
          { ...p, stars: p.stars - cost },
          { ...pet, food: { ...pet.food, [vocabId]: (pet.food[vocabId] ?? 0) + 1 } },
        ),
      );
      return true;
    },
    [progress],
  );

  const saveColoring = useCallback((pictureId: string, fills: Record<string, string>) => {
    setProgress((p) => ({
      ...p,
      coloring: { done: p.coloring?.done ?? [], fills: { ...p.coloring?.fills, [pictureId]: fills } },
    }));
  }, []);

  /** Tô xong một tranh: mỗi tranh, mỗi cách chơi chỉ thưởng sao một lần. */
  const finishColoring = useCallback(
    (pictureId: string, mode: ColoringMode): number => {
      const key = `${mode}:${pictureId}`;
      touchStreak();
      if (progress.coloring?.done.includes(key)) return 0;
      setProgress((p) => ({
        ...p,
        stars: p.stars + COLORING_STARS[mode],
        coloring: { fills: p.coloring?.fills ?? {}, done: [...(p.coloring?.done ?? []), key] },
      }));
      return COLORING_STARS[mode];
    },
    [progress.coloring, touchStreak],
  );

  /** Xong một ván ở Khu trò chơi: cộng sao và nhớ kết quả tốt nhất. */
  const finishArcade = useCallback(
    (gameId: ArcadeGameId, stars: number) => {
      setProgress((p) => ({
        ...p,
        stars: p.stars + stars,
        arcade: { ...p.arcade, [gameId]: Math.max(stars, p.arcade?.[gameId] ?? 0) },
      }));
      touchStreak();
    },
    [touchStreak],
  );

  const saveClub = useCallback(
    (club: ClubState) => setProgress((p) => ({ ...p, club: { ...club, updatedAt: Date.now() } })),
    [],
  );

  /** Đổi sao lấy xu của câu lạc bộ. Trả về false khi không đủ sao. */
  const starsToCoins = useCallback(
    (stars: number, coins: number): boolean => {
      if (!progress.club || progress.stars < stars) return false;
      setProgress((p) =>
        p.club
          ? { ...p, stars: p.stars - stars, club: { ...p.club, coins: p.club.coins + coins, updatedAt: Date.now() } }
          : p,
      );
      return true;
    },
    [progress],
  );

  const resetAll = useCallback(() => setProgress(freshProgress()), []);

  return {
    progress,
    muted,
    setMuted,
    unlockedLevels,
    justUnlocked,
    clearJustUnlocked: () => setJustUnlocked(null),
    setLevel,
    setAvatar,
    setPetName,
    completeGame,
    completeLessonStep,
    recordExam,
    buy,
    pickDecor,
    setPet,
    adoptPet,
    switchPet,
    buyFood,
    saveColoring,
    finishColoring,
    finishArcade,
    saveClub,
    starsToCoins,
    resetAll,
  };
}

/** Admin helper: wipe one child's save without mounting their session. */
/** Ghi đè tiến độ của một hồ sơ — dùng cho hồ sơ thử nghiệm ở trang quản trị. */
export function saveProgressFor(accountId: string, progress: UserProgress) {
  localStorage.setItem(storageKey(accountId), JSON.stringify(progress));
}

export function resetProgressFor(accountId: string) {
  localStorage.removeItem(storageKey(accountId));
}

/** Admin override: hand a child a tier they have not earned yet. */
export function setUnlockedFor(accountId: string, level: SkillLevel) {
  const p = loadProgressFor(accountId);
  localStorage.setItem(
    storageKey(accountId),
    JSON.stringify({ ...p, highestUnlocked: level, level: levelRank(p.level) > levelRank(level) ? level : p.level }),
  );
}
