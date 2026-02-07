'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, X, ChefHat, Search } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { ingredientMaster, freshnessOptions } from '@/data/ingredients';
import type { IngredientCategory, Freshness } from '@/types';

export default function HomePage() {
  const router = useRouter();
  const { ingredients, addIngredient, removeIngredient, setLoading } = useAppStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<IngredientCategory>('野菜');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = Object.keys(ingredientMaster).filter(
    (c) => c !== '調味料'
  ) as IngredientCategory[];

  const filteredIngredients = ingredientMaster[selectedCategory].filter((name) =>
    name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddIngredient = (name: string) => {
    if (!ingredients.find((i) => i.name === name)) {
      addIngredient({
        name,
        category: selectedCategory,
        freshness: '数日',
      });
    }
    setShowAddModal(false);
    setSearchQuery('');
  };

  const handleGenerateRecipes = async () => {
    if (ingredients.length === 0) {
      alert('食材を追加してください');
      return;
    }
    setLoading(true);
    router.push('/recipes');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* ヘッダー */}
      <header className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <ChefHat className="w-8 h-8" />
            <h1 className="text-2xl font-bold">レシピ生成</h1>
          </div>
          <p className="text-orange-100">冷蔵庫の食材からレシピを提案します</p>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-lg mx-auto px-4 py-6">
        {/* 食材リスト */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800">今ある食材</h2>
            <span className="text-sm text-gray-500">{ingredients.length}品</span>
          </div>

          {ingredients.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <p>食材を追加してください</p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {ingredients.map((ingredient) => (
                <div
                  key={ingredient.id}
                  className="flex items-center gap-1 bg-orange-50 text-orange-700 px-3 py-1.5 rounded-full text-sm"
                >
                  <span>{ingredient.name}</span>
                  <button
                    onClick={() => removeIngredient(ingredient.id)}
                    className="ml-1 hover:text-orange-900"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <button
            onClick={() => setShowAddModal(true)}
            className="mt-4 w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-orange-400 hover:text-orange-500 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>食材を追加</span>
          </button>
        </div>

        {/* レシピ生成ボタン */}
        <button
          onClick={handleGenerateRecipes}
          disabled={ingredients.length === 0}
          className="w-full py-4 bg-orange-500 text-white font-bold rounded-xl shadow-lg hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
        >
          <Search className="w-5 h-5" />
          <span>レシピを探す</span>
        </button>
      </main>

      {/* 食材追加モーダル */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white w-full max-h-[80vh] rounded-t-2xl overflow-hidden animate-slide-up">
            {/* モーダルヘッダー */}
            <div className="sticky top-0 bg-white border-b p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg">食材を追加</h3>
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setSearchQuery('');
                  }}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* 検索バー */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="食材を検索..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            {/* カテゴリタブ */}
            <div className="overflow-x-auto border-b">
              <div className="flex px-4 gap-1">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 text-sm whitespace-nowrap border-b-2 transition-colors ${
                      selectedCategory === category
                        ? 'border-orange-500 text-orange-600 font-medium'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* 食材リスト */}
            <div className="p-4 overflow-y-auto max-h-[50vh]">
              <div className="grid grid-cols-3 gap-2">
                {filteredIngredients.map((name) => {
                  const isAdded = ingredients.some((i) => i.name === name);
                  return (
                    <button
                      key={name}
                      onClick={() => handleAddIngredient(name)}
                      disabled={isAdded}
                      className={`py-2 px-3 rounded-lg text-sm transition-colors ${
                        isAdded
                          ? 'bg-orange-100 text-orange-600'
                          : 'bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                      }`}
                    >
                      {isAdded ? '✓ ' : ''}{name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
