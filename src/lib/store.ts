import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Ingredient, Recipe, Freshness } from '@/types';

interface AppState {
  // 食材
  ingredients: Ingredient[];
  addIngredient: (ingredient: Omit<Ingredient, 'id'>) => void;
  removeIngredient: (id: string) => void;
  updateIngredient: (id: string, updates: Partial<Ingredient>) => void;
  clearIngredients: () => void;
  
  // レシピ
  recipes: Recipe[];
  setRecipes: (recipes: Recipe[]) => void;
  savedRecipes: Recipe[];
  saveRecipe: (recipe: Recipe) => void;
  unsaveRecipe: (id: string) => void;
  
  // 調味料・器具
  ownedSeasonings: string[];
  toggleSeasoning: (name: string) => void;
  ownedUtensils: string[];
  toggleUtensil: (name: string) => void;
  
  // プロファイル
  allergies: string[];
  toggleAllergy: (name: string) => void;
  dislikes: string[];
  toggleDislike: (name: string) => void;
  
  // UI状態
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // 食材
      ingredients: [],
      addIngredient: (ingredient) =>
        set((state) => ({
          ingredients: [
            ...state.ingredients,
            { ...ingredient, id: crypto.randomUUID() },
          ],
        })),
      removeIngredient: (id) =>
        set((state) => ({
          ingredients: state.ingredients.filter((i) => i.id !== id),
        })),
      updateIngredient: (id, updates) =>
        set((state) => ({
          ingredients: state.ingredients.map((i) =>
            i.id === id ? { ...i, ...updates } : i
          ),
        })),
      clearIngredients: () => set({ ingredients: [] }),
      
      // レシピ
      recipes: [],
      setRecipes: (recipes) => set({ recipes }),
      savedRecipes: [],
      saveRecipe: (recipe) =>
        set((state) => ({
          savedRecipes: [...state.savedRecipes, recipe],
        })),
      unsaveRecipe: (id) =>
        set((state) => ({
          savedRecipes: state.savedRecipes.filter((r) => r.id !== id),
        })),
      
      // 調味料・器具
      ownedSeasonings: ['塩', '砂糖', '醤油', '味噌', 'サラダ油'],
      toggleSeasoning: (name) =>
        set((state) => ({
          ownedSeasonings: state.ownedSeasonings.includes(name)
            ? state.ownedSeasonings.filter((s) => s !== name)
            : [...state.ownedSeasonings, name],
        })),
      ownedUtensils: ['フライパン', '鍋', '電子レンジ', '包丁', 'まな板'],
      toggleUtensil: (name) =>
        set((state) => ({
          ownedUtensils: state.ownedUtensils.includes(name)
            ? state.ownedUtensils.filter((u) => u !== name)
            : [...state.ownedUtensils, name],
        })),
      
      // プロファイル
      allergies: [],
      toggleAllergy: (name) =>
        set((state) => ({
          allergies: state.allergies.includes(name)
            ? state.allergies.filter((a) => a !== name)
            : [...state.allergies, name],
        })),
      dislikes: [],
      toggleDislike: (name) =>
        set((state) => ({
          dislikes: state.dislikes.includes(name)
            ? state.dislikes.filter((d) => d !== name)
            : [...state.dislikes, name],
        })),
      
      // UI状態
      isLoading: false,
      setLoading: (loading) => set({ isLoading: loading }),
    }),
    {
      name: 'recipe-app-storage',
      partialize: (state) => ({
        ingredients: state.ingredients,
        savedRecipes: state.savedRecipes,
        ownedSeasonings: state.ownedSeasonings,
        ownedUtensils: state.ownedUtensils,
        allergies: state.allergies,
        dislikes: state.dislikes,
      }),
    }
  )
);
