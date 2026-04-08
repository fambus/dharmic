'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Music, BookOpen, Sparkles, ScrollText } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  { id: 'aarti', label: 'Aarti', icon: Music, path: '/library/aarti' },
  { id: 'chalisa', label: 'Chalisa', icon: BookOpen, path: '/library/chalisa' },
  { id: 'mantra', label: 'Mantra', icon: Sparkles, path: '/library/mantra' },
  { id: 'katha', label: 'Katha', icon: ScrollText, path: '/library/katha' },
];

export function CategoryTabs() {
  const pathname = usePathname();

  return (
    <div className="grid grid-cols-4 gap-2 mb-4">
      {categories.map((cat) => {
        const Icon = cat.icon;
        const isActive = pathname?.startsWith(cat.path);
        return (
          <Link key={cat.id} href={cat.path}>
            <div
              className={cn(
                'flex flex-col items-center gap-1.5 p-3 rounded-xl transition-colors border',
                isActive
                  ? 'bg-orange-500 text-white border-orange-500'
                  : 'bg-white text-gray-600 border-orange-100 hover:border-orange-300'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{cat.label}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
