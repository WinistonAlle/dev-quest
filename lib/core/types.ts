import type { Body } from './hero';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type Frequency = 'daily' | 'weekly';
export type DevClass = 'frontend' | 'backend' | 'devops' | 'security' | 'data' | 'mobile' | 'qa' | 'indie';
export type Slot =
  | 'desk' | 'chair' | 'monitor' | 'keyboard' | 'peripherals' | 'pc' | 'window' | 'wall' | 'environment' | 'pet'
  | 'bed' | 'rug' | 'lamp' | 'hobby' | 'toy'
  | 'sofa' | 'tv' | 'table' | 'art' | 'music' | 'nook' | 'play'
  | 'fridge' | 'stove' | 'coffee' | 'food' | 'dining' | 'helper'
  | 'train' | 'garden' | 'lounge' | 'grill' | 'air'
  | 'outfit' | 'hat' | 'face' | 'back';
export type RoomKey = 'quarto' | 'sala' | 'cozinha' | 'terraco';
export type Rarity = 'comum' | 'incomum' | 'raro' | 'epico' | 'lendario';
export type BossKind = 'bug' | 'deadline' | 'legacy' | 'merge' | 'meeting' | 'panic';

export interface Habit { id: string; name: string; freq: Frequency; diff: Difficulty; streak: number; best: number; last: string | null; created: string }
export interface Todo { id: string; name: string; diff: Difficulty; created: string }
export interface BossState { week: string; kind: BossKind; hp: number; max: number; hits: number; beaten: boolean }
export interface DayLog { habits: number; todos: number; xp: number }

/** O save inteiro. É o que vai para o aparelho e, com conta, para a nuvem. */
export interface Save {
  v: 1; createdAt: string; updatedAt: number;
  name: string; cls: DevClass; body: Body; goals: string[];
  xp: number; coins: number; streak: { n: number; best: number; last: string | null };
  habits: Habit[]; todos: Todo[]; log: Record<string, DayLog>;
  owned: string[]; equipped: Partial<Record<Slot, string>>;
  achievements: Record<string, string>; boss: BossState | null; trophies: BossKind[]; bossesSeen: number;
  quests: { day: string; claimed: string[]; hard: number }; stats: { habits: number; todos: number; damage: number; crits: number };
  tour: boolean; sound: boolean;
}
export type GameEvent =
  | { type: 'reward'; coins: number; xp: number; bonus: boolean }
  | { type: 'hit'; dmg: number; crit: boolean; kill: boolean }
  | { type: 'level'; level: number }
  | { type: 'rank'; rank: 1 | 2 }
  | { type: 'achievement'; key: string }
  | { type: 'loot'; boss: BossKind; item: string | null; coins: number }
  | { type: 'quest'; key: string; coins: number };
export interface Outcome { save: Save; events: GameEvent[] }
