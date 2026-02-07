'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronRight, AlertTriangle, Heart, Utensils, MessageSquare, Shield, Info } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { allergyItems, seasoningMaster, utensilMaster } from '@/data/ingredients';

type SettingSection = 'main' | 'allergies' | 'dislikes' | 'seasonings' | 'utensils' | 'feedback';

export default function SettingsPage() {
  const router = useRouter();
  const [section, setSection] = useState<SettingSection>('main');
  const {
    allergies,
    toggleAllergy,
    dislikes,
    toggleDislike,
    ownedSeasonings,
    toggleSeasoning,
    ownedUtensils,
    toggleUtensil,
  } = useAppStore();

  const [feedbackType, setFeedbackType] = useState<'要望' | 'バグ' | 'その他'>('要望');
  const [feedbackContent, setFeedbackContent] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  const handleSendFeedback = () => {
    if (!feedbackContent.trim()) return;
    // TODO: 実際にNotionに送信
    console.log('Feedback:', { type: feedbackType, content: feedbackContent });
    setFeedbackSent(true);
    setTimeout(() => {
      setFeedbackSent(false);
      setFeedbackContent('');
      setSection('main');
    }, 2000);
  };

  // メイン設定画面
  if (section === 'main') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-lg mx-auto px-4 h-14 flex items-center gap-4">
            <button onClick={() => router.back()} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-bold text-lg">設定</h1>
          </div>
        </header>

        <main className="max-w-lg mx-auto px-4 py-4">
          {/* プロファイル */}
          <div className="mb-6">
            <h2 className="text-sm font-medium text-gray-500 mb-2 px-2">プロファイル</h2>
            <div className="bg-white rounded-xl overflow-hidden">
              <button
                onClick={() => setSection('allergies')}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                  <div className="text-left">
                    <p className="font-medium">アレルギー設定</p>
                    <p className="text-sm text-gray-500">{allergies.length}件登録中</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
              <div className="border-t" />
              <button
                onClick={() => setSection('dislikes')}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-pink-500" />
                  <div className="text-left">
                    <p className="font-medium">嫌いな食材</p>
                    <p className="text-sm text-gray-500">{dislikes.length}件登録中</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>

          {/* 持ち物管理 */}
          <div className="mb-6">
            <h2 className="text-sm font-medium text-gray-500 mb-2 px-2">持ち物管理</h2>
            <div className="bg-white rounded-xl overflow-hidden">
              <button
                onClick={() => setSection('seasonings')}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">🧂</span>
                  <div className="text-left">
                    <p className="font-medium">調味料</p>
                    <p className="text-sm text-gray-500">{ownedSeasonings.length}件登録中</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
              <div className="border-t" />
              <button
                onClick={() => setSection('utensils')}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <Utensils className="w-5 h-5 text-gray-600" />
                  <div className="text-left">
                    <p className="font-medium">調理器具</p>
                    <p className="text-sm text-gray-500">{ownedUtensils.length}件登録中</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>

          {/* サポート */}
          <div className="mb-6">
            <h2 className="text-sm font-medium text-gray-500 mb-2 px-2">サポート</h2>
            <div className="bg-white rounded-xl overflow-hidden">
              <button
                onClick={() => setSection('feedback')}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-blue-500" />
                  <p className="font-medium">フィードバック</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>

          {/* その他 */}
          <div className="mb-6">
            <h2 className="text-sm font-medium text-gray-500 mb-2 px-2">その他</h2>
            <div className="bg-white rounded-xl overflow-hidden">
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <Info className="w-5 h-5 text-gray-500" />
                  <p className="font-medium">バージョン</p>
                </div>
                <span className="text-gray-500">1.0.0</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // アレルギー設定
  if (section === 'allergies') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-lg mx-auto px-4 h-14 flex items-center gap-4">
            <button onClick={() => setSection('main')} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-bold text-lg">アレルギー設定</h1>
          </div>
        </header>

        <main className="max-w-lg mx-auto px-4 py-4">
          <p className="text-sm text-gray-500 mb-4">
            選択したアレルギー品目を含むレシピは除外されます。
          </p>

          {Object.entries(allergyItems).map(([category, items]) => (
            <div key={category} className="mb-6">
              <h2 className="text-sm font-medium text-gray-500 mb-2">{category}</h2>
              <div className="bg-white rounded-xl p-4">
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <button
                      key={item}
                      onClick={() => toggleAllergy(item)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                        allergies.includes(item)
                          ? 'bg-red-500 text-white'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </main>
      </div>
    );
  }

  // 調味料設定
  if (section === 'seasonings') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-lg mx-auto px-4 h-14 flex items-center gap-4">
            <button onClick={() => setSection('main')} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-bold text-lg">調味料</h1>
          </div>
        </header>

        <main className="max-w-lg mx-auto px-4 py-4">
          <p className="text-sm text-gray-500 mb-4">
            持っている調味料を選択すると、レシピ提案の精度が上がります。
          </p>

          {Object.entries(seasoningMaster).map(([category, items]) => (
            <div key={category} className="mb-6">
              <h2 className="text-sm font-medium text-gray-500 mb-2">{category}</h2>
              <div className="bg-white rounded-xl p-4">
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <button
                      key={item}
                      onClick={() => toggleSeasoning(item)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                        ownedSeasonings.includes(item)
                          ? 'bg-orange-500 text-white'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {ownedSeasonings.includes(item) ? '✓ ' : ''}{item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </main>
      </div>
    );
  }

  // 調理器具設定
  if (section === 'utensils') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-lg mx-auto px-4 h-14 flex items-center gap-4">
            <button onClick={() => setSection('main')} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-bold text-lg">調理器具</h1>
          </div>
        </header>

        <main className="max-w-lg mx-auto px-4 py-4">
          <p className="text-sm text-gray-500 mb-4">
            持っている調理器具を選択すると、対応したレシピを優先的に提案します。
          </p>

          {Object.entries(utensilMaster).map(([category, items]) => (
            <div key={category} className="mb-6">
              <h2 className="text-sm font-medium text-gray-500 mb-2">{category}</h2>
              <div className="bg-white rounded-xl p-4">
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <button
                      key={item}
                      onClick={() => toggleUtensil(item)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                        ownedUtensils.includes(item)
                          ? 'bg-orange-500 text-white'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {ownedUtensils.includes(item) ? '✓ ' : ''}{item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </main>
      </div>
    );
  }

  // フィードバック
  if (section === 'feedback') {
    if (feedbackSent) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="text-5xl mb-4">✨</div>
            <h2 className="text-xl font-bold mb-2">送信しました！</h2>
            <p className="text-gray-500">ご意見ありがとうございます</p>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-lg mx-auto px-4 h-14 flex items-center gap-4">
            <button onClick={() => setSection('main')} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-bold text-lg">フィードバック</h1>
          </div>
        </header>

        <main className="max-w-lg mx-auto px-4 py-4">
          <div className="bg-white rounded-xl p-4 mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">種別</label>
            <div className="flex gap-2">
              {(['要望', 'バグ', 'その他'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFeedbackType(type)}
                  className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                    feedbackType === type
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">内容</label>
            <textarea
              value={feedbackContent}
              onChange={(e) => setFeedbackContent(e.target.value)}
              placeholder="ご意見・ご要望をお聞かせください"
              className="w-full h-32 p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <button
            onClick={handleSendFeedback}
            disabled={!feedbackContent.trim()}
            className="w-full py-3 bg-orange-500 text-white font-medium rounded-xl disabled:bg-gray-300 transition-colors"
          >
            送信する
          </button>

          <p className="text-xs text-gray-400 text-center mt-4">
            ※ フィードバックは匿名で送信されます
          </p>
        </main>
      </div>
    );
  }

  // 嫌いな食材（未実装）
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <p className="text-gray-500">準備中...</p>
    </div>
  );
}
