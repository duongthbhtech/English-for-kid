import { useCallback, useEffect, useState } from 'react';
import type { AgeLevel, GameId, UserProgress } from '../types';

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
  avatar: '🦊',
  stars: 0,
  streakDays: 0,
  lastPlayedDate: '',
  completedGames: {},
  unlockedStickers: [],
  petName: 'Bông',
  petAccessories: [],
};

export function loadProgressFor(accountId: string): UserProgress {
  try {
    const raw = localStorage.getItem(storageKey(accountId));
    if (!raw) return defaultProgress;
    return { ...defaultProgress, ...(JSON.parse(raw) as Partial<UserProgress>) };
  } catch {
    return defaultProgress;
  }
}

export function useProgress(accountId: string) {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgressFor(accountId));
  const [muted, setMuted] = useState<boolean>(() => localStorage.getItem('kea.muted') === '1');

  // Switching profile (login as another kid) loads that child's own save file.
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

  useEffect(() => {
    localStorage.setItem('kea.muted', muted ? '1' : '0');
  }, [muted]);

  /** Bump the daily streak once per calendar day. */
  const touchStreak = useCallback(() => {
    setProgress((p) => {
      const today = todayKey();
      if (p.lastPlayedDate === today) return p;
      const gap = p.lastPlayedDate ? daysBetween(p.lastPlayedDate, today) : 99;
      return { ...p, lastPlayedDate: today, streakDays: gap === 1 ? p.streakDays + 1 : 1 };
    });
  }, []);

  const setLevel = useCallback((level: AgeLevel) => setProgress((p) => ({ ...p, level })), []);
  const setAvatar = useCallback((avatar: string) => setProgress((p) => ({ ...p, avatar })), []);
  const setPetName = useCallback((petName: string) => setProgress((p) => ({ ...p, petName })), []);
  const addStars = useCallback((n: number) => setProgress((p) => ({ ...p, stars: p.stars + n })), []);

  const completeGame = useCallback(
    (topicId: string, gameId: GameId, starsEarned: number) => {
      setProgress((p) => {
        const done = p.completedGames[topicId] ?? [];
        const isFirstTime = !done.includes(gameId);
        return {
          ...p,
          stars: p.stars + starsEarned,
          completedGames: isFirstTime ? { ...p.completedGames, [topicId]: [...done, gameId] } : p.completedGames,
        };
      });
      touchStreak();
    },
    [touchStreak],
  );

  const buy = useCallback((cost: number, kind: 'sticker' | 'accessory', id: string): boolean => {
    let ok = false;
    setProgress((p) => {
      const owned = kind === 'sticker' ? p.unlockedStickers : p.petAccessories;
      if (owned.includes(id) || p.stars < cost) return p;
      ok = true;
      return kind === 'sticker'
        ? { ...p, stars: p.stars - cost, unlockedStickers: [...p.unlockedStickers, id] }
        : { ...p, stars: p.stars - cost, petAccessories: [...p.petAccessories, id] };
    });
    return ok;
  }, []);

  const resetAll = useCallback(() => setProgress(defaultProgress), []);

  return { progress, muted, setMuted, setLevel, setAvatar, setPetName, addStars, completeGame, buy, resetAll };
}

/** Admin helper: wipe one child's save without mounting their session. */
export function resetProgressFor(accountId: string) {
  localStorage.removeItem(storageKey(accountId));
}
