
export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  portion: string;
  category: 'Main' | 'Snack' | 'Drink';
  icon: string;
}

export interface FoodCombo {
  id: string;
  name: string;
  description: string;
  items: string[];
}

export interface Exercise {
  id: string;
  name: string;
  kcalPerMin: number;
  icon: string;
  color?: string;
}

export interface KarmaState {
  [foodId: string]: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface UserProfile {
  name: string;
  weight: number;
  goal: string;
  avatarSeed: string;
  joinedDate: string;
}

export interface DiaryEntry {
  id: string;
  type: 'food' | 'exercise';
  name: string;
  calories: number;
  timestamp: string;
  icon: string;
}
