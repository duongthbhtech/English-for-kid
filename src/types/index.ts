export type AgeLevel = 'level1' | 'level2' | 'level3'; // 5-6 | 7-8 | 8-9

export type GameId =
  | 'flashcard'
  | 'memory'
  | 'balloon'
  | 'quiz'
  | 'oddone'
  | 'missing'
  | 'spell'
  | 'sentence'
  | 'simon'
  | 'speak';

export type Role = 'admin' | 'kid';

export interface VocabItem {
  id: string;
  word: string;
  meaningVi: string;
  emoji: string;
  sentence: string;
  levels: AgeLevel[];
}

export interface DialogueOption {
  label: string;
  emoji: string;
  isCorrect?: boolean;
  npcReply: string;
}

export interface DialogueStep {
  id: string;
  npcName: string;
  npcEmoji: string;
  npcText: string;
  expectedKeywords: string[];
  options: DialogueOption[];
}

export interface Topic {
  id: string;
  title: string;
  titleVi: string;
  emoji: string;
  color: string;
  vocab: VocabItem[];
  roleplay: Record<AgeLevel, DialogueStep[]>;
}

export interface UserProgress {
  level: AgeLevel;
  avatar: string;
  stars: number;
  streakDays: number;
  lastPlayedDate: string;
  completedGames: Record<string, GameId[]>;
  unlockedStickers: string[];
  petName: string;
  petAccessories: string[];
}

export interface Sticker {
  id: string;
  emoji: string;
  label: string;
  cost: number;
}

export interface PetAccessory {
  id: string;
  emoji: string;
  label: string;
  cost: number;
  slot: 'hat' | 'face' | 'food';
}

export interface Account {
  id: string;
  name: string;
  role: Role;
  avatar: string;
  /** Admin accounts require a password hash; kid profiles may use an optional 4-digit PIN. */
  passwordHash?: string;
  pinHash?: string;
  createdAt: string;
}

export interface AuthSession {
  accountId: string;
  role: Role;
}
