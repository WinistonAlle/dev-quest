export type Difficulty = 'easy' | 'medium' | 'hard';
export type Frequency = 'daily' | 'weekly';
export type ItemType = 'avatar' | 'setup';
export type DevLevel = 'junior' | 'mid_senior' | 'freelancer' | 'student';

export type Slot =
  | 'monitor' | 'keyboard' | 'chair' | 'desk' | 'environment' | 'peripherals' | 'window'
  | 'skin_tone' | 'hair' | 'outfit' | 'accessory';

export interface Profile {
  id: string;
  username: string | null;
  level: number;
  xp: number;
  coins: number;
  streak_days: number;
  last_completion_date: string | null;
  onboarding_goals: string[];
  onboarding_dev_level: DevLevel | null;
  onboarding_completed: boolean;
  is_plus: boolean;
  created_at: string;
}

export interface Habit {
  id: string;
  user_id: string;
  name: string;
  frequency: Frequency;
  difficulty: Difficulty;
  current_streak: number;
  longest_streak: number;
  is_active: boolean;
  created_at: string;
}

export interface Todo {
  id: string;
  user_id: string;
  name: string;
  difficulty: Difficulty;
  is_completed: boolean;
  completed_at: string | null;
  created_at: string;
}

export interface Item {
  id: string;
  name: string;
  slot: Slot;
  item_type: ItemType;
  price_coins: number;
  required_level: number;
  is_plus: boolean;
  asset_key: string;
  sort_order: number;
}

export interface Achievement {
  id: string;
  key: string;
  name: string;
  description: string;
  badge_asset_key: string;
}

export interface RewardResult {
  coins: number;
  xp: number;
  streakBonus: boolean;
}
