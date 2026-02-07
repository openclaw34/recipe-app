// 食材
export interface Ingredient {
  id: string;
  name: string;
  category: IngredientCategory;
  amount?: string;
  freshness?: Freshness;
}

export type IngredientCategory = 
  | '野菜'
  | '肉類'
  | '魚介類'
  | '卵・乳製品'
  | '豆腐・加工品'
  | '米・麺・パン'
  | '調味料'
  | 'その他';

export type Freshness = 
  | 'すぐ使う'
  | '数日'
  | '1-2週間'
  | '1ヶ月'
  | '長期保存';

// 調味料
export interface Seasoning {
  id: string;
  name: string;
  category: SeasoningCategory;
  owned: boolean;
}

export type SeasoningCategory = 
  | '基本調味料'
  | '油類'
  | 'スパイス'
  | 'ソース類'
  | 'だし類';

// 調理器具
export interface Utensil {
  id: string;
  name: string;
  category: UtensilCategory;
  owned: boolean;
}

export type UtensilCategory = 
  | '加熱器具'
  | '調理家電'
  | '調理道具';

// レシピ
export interface Recipe {
  id: string;
  name: string;
  description: string;
  cookingTime: number; // 分
  calories: number;
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  missingIngredients?: string[];
}

export interface RecipeIngredient {
  name: string;
  amount: string;
  isOptional?: boolean;
}

export interface RecipeStep {
  order: number;
  instruction: string;
  duration?: number; // 秒
  tips?: string;
}

// ユーザープロファイル
export interface UserProfile {
  allergies: string[];
  dislikes: string[];
  savedRecipes: string[];
}

// フィルター
export interface RecipeFilter {
  maxCookingTime?: number;
  needShopping?: boolean;
  prioritizeExpiring?: boolean;
}
