'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Settings, ChefHat } from 'lucide-react';

export function Header() {
  const pathname = usePathname();
  
  const getTitle = () => {
    if (pathname === '/') return 'レシピ生成';
    if (pathname === '/recipes') return 'レシピ一覧';
    if (pathname.startsWith('/recipe/')) return 'レシピ詳細';
    if (pathname === '/settings') return '設定';
    return 'レシピ生成';
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <ChefHat className="w-6 h-6 text-orange-500" />
          <span className="font-bold text-lg text-gray-800">{getTitle()}</span>
        </Link>
        
        <Link 
          href="/settings"
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <Settings className="w-5 h-5 text-gray-600" />
        </Link>
      </div>
    </header>
  );
}
