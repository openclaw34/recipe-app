'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronLeft, ChevronRight, Clock, Users, Bookmark, Volume2, VolumeX, ChefHat } from 'lucide-react';
import { useAppStore } from '@/lib/store';

export default function RecipeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { recipes, savedRecipes, saveRecipe, unsaveRecipe } = useAppStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [isCooking, setIsCooking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const recipe = recipes.find((r) => r.id === id);
  const isSaved = savedRecipes.some((r) => r.id === id);

  if (!recipe) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">レシピが見つかりません</p>
          <button
            onClick={() => router.push('/')}
            className="mt-4 text-orange-500 underline"
          >
            ホームに戻る
          </button>
        </div>
      </div>
    );
  }

  const toggleSave = () => {
    if (isSaved) {
      unsaveRecipe(recipe.id);
    } else {
      saveRecipe(recipe);
    }
  };

  const speakStep = (text: string) => {
    if ('speechSynthesis' in window && voiceEnabled) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      speechSynthesis.speak(utterance);
    }
  };

  const goToStep = (step: number) => {
    if (step >= 0 && step < recipe.steps.length) {
      setCurrentStep(step);
      if (voiceEnabled) {
        speakStep(recipe.steps[step].instruction);
      }
    }
  };

  // 概要画面
  if (!isCooking) {
    return (
      <div className="min-h-screen bg-gray-50 pb-6">
        {/* ヘッダー */}
        <header className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
            <button onClick={() => router.back()} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button onClick={toggleSave} className={isSaved ? 'text-orange-500' : 'text-gray-400'}>
              <Bookmark className="w-6 h-6" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </header>

        <main className="max-w-lg mx-auto px-4 py-4">
          {/* レシピ画像プレースホルダー */}
          <div className="h-48 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center mb-6">
            <ChefHat className="w-20 h-20 text-orange-400" />
          </div>

          {/* レシピ情報 */}
          <h1 className="text-2xl font-bold mb-2">{recipe.name}</h1>
          <p className="text-gray-600 mb-4">{recipe.description}</p>

          <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{recipe.cookingTime}分</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{recipe.servings}人分</span>
            </div>
          </div>

          {/* 材料リスト */}
          <div className="bg-white rounded-xl p-4 mb-6">
            <h2 className="font-bold text-lg mb-4">材料</h2>
            <ul className="space-y-2">
              {recipe.ingredients.map((ing, index) => (
                <li key={index} className="flex justify-between py-2 border-b last:border-0">
                  <span>{ing.name}</span>
                  <span className="text-gray-500">{ing.amount}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 調理開始ボタン */}
          <button
            onClick={() => {
              setIsCooking(true);
              setCurrentStep(0);
            }}
            className="w-full py-4 bg-orange-500 text-white font-bold rounded-xl shadow-lg hover:bg-orange-600 transition-colors"
          >
            調理開始
          </button>
        </main>
      </div>
    );
  }

  // 紙芝居画面
  const step = recipe.steps[currentStep];
  const progress = ((currentStep + 1) / recipe.steps.length) * 100;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* ヘッダー */}
      <header className="p-4 flex items-center justify-between">
        <button
          onClick={() => setIsCooking(false)}
          className="p-2 hover:bg-white/10 rounded-full"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="text-center">
          <p className="text-sm text-gray-400">{recipe.name}</p>
          <p className="font-medium">
            ステップ {currentStep + 1} / {recipe.steps.length}
          </p>
        </div>
        <button
          onClick={() => setVoiceEnabled(!voiceEnabled)}
          className={`p-2 rounded-full ${voiceEnabled ? 'bg-orange-500' : 'hover:bg-white/10'}`}
        >
          {voiceEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
        </button>
      </header>

      {/* プログレスバー */}
      <div className="px-4">
        <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-orange-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* ステップ内容 */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 bg-orange-500/20 rounded-full flex items-center justify-center mb-8">
          <span className="text-4xl font-bold text-orange-500">{step.order}</span>
        </div>

        <p className="text-xl leading-relaxed mb-6">{step.instruction}</p>

        {step.tips && (
          <div className="bg-orange-500/20 rounded-lg p-4 text-orange-300 text-sm">
            💡 {step.tips}
          </div>
        )}

        {step.duration && (
          <div className="mt-6 text-gray-400">
            目安時間: {Math.floor(step.duration / 60)}分{step.duration % 60}秒
          </div>
        )}
      </main>

      {/* ナビゲーション */}
      <footer className="p-6 flex items-center justify-between">
        <button
          onClick={() => goToStep(currentStep - 1)}
          disabled={currentStep === 0}
          className="flex items-center gap-2 px-6 py-3 bg-white/10 rounded-xl disabled:opacity-30"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>前へ</span>
        </button>

        {currentStep === recipe.steps.length - 1 ? (
          <button
            onClick={() => {
              setIsCooking(false);
              router.push('/');
            }}
            className="flex items-center gap-2 px-6 py-3 bg-orange-500 rounded-xl"
          >
            <span>完成！</span>
          </button>
        ) : (
          <button
            onClick={() => goToStep(currentStep + 1)}
            className="flex items-center gap-2 px-6 py-3 bg-orange-500 rounded-xl"
          >
            <span>次へ</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </footer>
    </div>
  );
}
