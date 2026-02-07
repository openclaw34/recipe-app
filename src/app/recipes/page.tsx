'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Clock, Flame, ChefHat, Bookmark, ShoppingCart } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import type { Recipe } from '@/types';

// モックレシピ生成（後でAI APIに置き換え）
const generateMockRecipes = (ingredients: string[]): Recipe[] => {
  const recipes: Recipe[] = [
    {
      id: '1',
      name: '野菜炒め',
      description: 'シンプルで美味しい野菜炒め。食材を活かした王道の一品です。',
      cookingTime: 15,
      calories: 250,
      servings: 2,
      difficulty: 'easy',
      ingredients: [
        { name: 'キャベツ', amount: '1/4個' },
        { name: 'にんじん', amount: '1/2本' },
        { name: '豚こま切れ', amount: '150g' },
        { name: '塩', amount: '少々' },
        { name: 'こしょう', amount: '少々' },
      ],
      steps: [
        { order: 1, instruction: '野菜を一口大に切ります。', tips: 'キャベツは芯を取り除いてください' },
        { order: 2, instruction: 'フライパンに油を熱し、豚肉を炒めます。', duration: 120 },
        { order: 3, instruction: '肉に火が通ったら野菜を加えて炒めます。', duration: 180 },
        { order: 4, instruction: '塩こしょうで味を調えて完成です。' },
      ],
    },
    {
      id: '2',
      name: '簡単オムレツ',
      description: 'ふわふわのオムレツ。朝食やランチにぴったりです。',
      cookingTime: 10,
      calories: 320,
      servings: 1,
      difficulty: 'easy',
      ingredients: [
        { name: '卵', amount: '2個' },
        { name: '牛乳', amount: '大さじ2' },
        { name: 'バター', amount: '10g' },
        { name: '塩', amount: '少々' },
      ],
      steps: [
        { order: 1, instruction: '卵を溶き、牛乳と塩を加えて混ぜます。' },
        { order: 2, instruction: 'フライパンにバターを溶かします。', tips: '中火で溶かしましょう' },
        { order: 3, instruction: '卵液を流し入れ、菜箸で大きくかき混ぜます。', duration: 60 },
        { order: 4, instruction: '半熟の状態で形を整えて完成です。' },
      ],
    },
    {
      id: '3',
      name: '味噌汁',
      description: '定番の味噌汁。具材はお好みでアレンジできます。',
      cookingTime: 15,
      calories: 80,
      servings: 2,
      difficulty: 'easy',
      ingredients: [
        { name: '豆腐', amount: '1/2丁' },
        { name: 'わかめ', amount: '適量' },
        { name: '味噌', amount: '大さじ2' },
        { name: '顆粒だし', amount: '小さじ1' },
      ],
      steps: [
        { order: 1, instruction: '鍋に水400mlと顆粒だしを入れて火にかけます。' },
        { order: 2, instruction: '豆腐を一口大に切って加えます。' },
        { order: 3, instruction: '沸騰したらわかめを加えます。' },
        { order: 4, instruction: '火を弱め、味噌を溶き入れて完成です。', tips: '沸騰させると風味が飛ぶので注意' },
      ],
    },
  ];

  return recipes;
};

export default function RecipesPage() {
  const router = useRouter();
  const { ingredients, recipes, setRecipes, savedRecipes, saveRecipe, unsaveRecipe, isLoading, setLoading } = useAppStore();
  const [sortBy, setSortBy] = useState<'recommend' | 'time' | 'calories'>('recommend');

  useEffect(() => {
    // レシピ生成
    const generate = async () => {
      if (recipes.length === 0 && ingredients.length > 0) {
        // モックレシピを生成（後でAI APIに置き換え）
        await new Promise((resolve) => setTimeout(resolve, 1500));
        const generatedRecipes = generateMockRecipes(ingredients.map((i) => i.name));
        setRecipes(generatedRecipes);
      }
      setLoading(false);
    };

    generate();
  }, [ingredients, recipes.length, setRecipes, setLoading]);

  const sortedRecipes = [...recipes].sort((a, b) => {
    if (sortBy === 'time') return a.cookingTime - b.cookingTime;
    if (sortBy === 'calories') return a.calories - b.calories;
    return 0;
  });

  const isSaved = (id: string) => savedRecipes.some((r) => r.id === id);

  const toggleSave = (recipe: Recipe) => {
    if (isSaved(recipe.id)) {
      unsaveRecipe(recipe.id);
    } else {
      saveRecipe(recipe);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <ChefHat className="w-16 h-16 text-orange-500 mx-auto animate-bounce" />
          <p className="mt-4 text-gray-600 font-medium">レシピを生成中...</p>
          <p className="text-sm text-gray-400 mt-2">
            {ingredients.length}個の食材からレシピを考えています
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      {/* ヘッダー */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-lg mx-auto px-4 h-14 flex items-center gap-4">
          <button onClick={() => router.back()} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-bold text-lg">おすすめレシピ</h1>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-4">
        {/* ソートオプション */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {[
            { value: 'recommend', label: 'おすすめ順' },
            { value: 'time', label: '時間順' },
            { value: 'calories', label: 'カロリー順' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => setSortBy(option.value as typeof sortBy)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                sortBy === option.value
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-gray-600 border'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* レシピリスト */}
        <div className="space-y-4">
          {sortedRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white rounded-xl shadow-sm overflow-hidden"
            >
              {/* レシピ画像プレースホルダー */}
              <div className="h-40 bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                <ChefHat className="w-16 h-16 text-orange-400" />
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-lg">{recipe.name}</h3>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSave(recipe);
                    }}
                    className={`p-2 rounded-full ${
                      isSaved(recipe.id) ? 'text-orange-500' : 'text-gray-400'
                    }`}
                  >
                    <Bookmark className="w-5 h-5" fill={isSaved(recipe.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <p className="text-sm text-gray-600 mb-3">{recipe.description}</p>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{recipe.cookingTime}分</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Flame className="w-4 h-4" />
                    <span>{recipe.calories}kcal</span>
                  </div>
                </div>

                <button
                  onClick={() => router.push(`/recipe/${recipe.id}`)}
                  className="w-full py-3 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition-colors"
                >
                  このレシピを見る
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
