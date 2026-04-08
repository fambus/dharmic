'use client';

import { useState } from 'react';
import { Music, BookOpen, Sparkles, ScrollText, ArrowRight } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { SearchInput } from '@/components/ui/SearchInput';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const categories = [
  {
    id: 'aarti',
    label: 'Aarti',
    labelHi: 'आरती',
    icon: Music,
    path: '/library/aarti',
    color: 'from-rose-500 to-orange-500',
    count: 8,
    desc: 'Devotional hymns for daily worship',
  },
  {
    id: 'chalisa',
    label: 'Chalisa',
    labelHi: 'चालीसा',
    icon: BookOpen,
    path: '/library/chalisa',
    color: 'from-blue-500 to-indigo-500',
    count: 1,
    desc: 'Forty-verse devotional poems',
  },
  {
    id: 'mantra',
    label: 'Mantra',
    labelHi: 'मंत्र',
    icon: Sparkles,
    path: '/library/mantra',
    color: 'from-amber-500 to-yellow-500',
    count: 8,
    desc: 'Sacred chants and invocations',
  },
  {
    id: 'katha',
    label: 'Katha',
    labelHi: 'कथा',
    icon: ScrollText,
    path: '/library/katha',
    color: 'from-green-500 to-emerald-500',
    count: 3,
    desc: 'Devotional stories and narratives',
  },
];

export default function LibraryPage() {
  const [search, setSearch] = useState('');

  return (
    <PageContainer>
      <h1 className="text-lg font-bold text-gray-800 mb-1">Library</h1>
      <p className="text-sm text-gray-500 mb-4">Explore aartis, chalisas, mantras & more</p>

      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search aartis, mantras..."
        className="mb-6"
      />

      <div className="space-y-3">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <Link key={cat.id} href={cat.path}>
              <div className="bg-white rounded-2xl border border-orange-100 p-4 hover:border-orange-300 transition-colors flex items-center gap-4">
                <div
                  className={cn(
                    'w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center shrink-0',
                    cat.color
                  )}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-800">{cat.label}</h3>
                    <span className="text-xs text-gray-400 font-hindi">{cat.labelHi}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{cat.desc}</p>
                  <p className="text-xs text-orange-500 mt-1">{cat.count} items</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-300 shrink-0" />
              </div>
            </Link>
          );
        })}
      </div>
    </PageContainer>
  );
}
