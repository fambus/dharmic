'use client';

import { Trash2, BookOpen, Music, ScrollText, Scroll, Calendar } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { EmptyState } from '@/components/saved/EmptyState';
import { Badge } from '@/components/ui/Badge';
import { useBookmarks } from '@/hooks/useBookmarks';
import Link from 'next/link';

const TYPE_CONFIG: Record<string, { label: string; labelHi: string; icon: typeof BookOpen; color: string }> = {
  aarti: { label: 'Aartis', labelHi: 'आरती', icon: Music, color: 'text-orange-600' },
  chalisa: { label: 'Chalisas', labelHi: 'चालीसा', icon: ScrollText, color: 'text-blue-600' },
  mantra: { label: 'Mantras', labelHi: 'मंत्र', icon: Scroll, color: 'text-purple-600' },
  katha: { label: 'Kathas', labelHi: 'कथा', icon: BookOpen, color: 'text-green-600' },
  festival: { label: 'Festivals', labelHi: 'त्योहार', icon: Calendar, color: 'text-red-600' },
};

export default function SavedPage() {
  const { bookmarks, isLoading, removeBookmark } = useBookmarks();

  if (isLoading) {
    return (
      <PageContainer>
        <h1 className="text-lg font-bold text-gray-800 mb-4">Saved</h1>
        <div className="animate-pulse space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-orange-100 rounded-xl" />
          ))}
        </div>
      </PageContainer>
    );
  }

  const getLink = (id: string, type: string) => {
    switch (type) {
      case 'aarti': return `/library/aarti/${id}`;
      case 'chalisa': return `/library/chalisa/${id}`;
      case 'mantra': return `/library/mantra/${id}`;
      case 'katha': return `/library/katha/${id}`;
      case 'festival': return `/festival/${id}`;
      default: return '/';
    }
  };

  const formatName = (id: string) =>
    id.replace(/-\d{4}$/, '').replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  // Group bookmarks by type
  const grouped = bookmarks.reduce<Record<string, typeof bookmarks>>((acc, item) => {
    if (!acc[item.type]) acc[item.type] = [];
    acc[item.type].push(item);
    return acc;
  }, {});

  const typeOrder = ['aarti', 'chalisa', 'mantra', 'katha', 'festival'];

  return (
    <PageContainer>
      <h1 className="text-lg font-bold text-gray-800 mb-1">Saved</h1>
      <p className="text-sm text-gray-500 mb-4">Your bookmarked content</p>

      {bookmarks.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-5">
          {typeOrder.map((type) => {
            const items = grouped[type];
            if (!items || items.length === 0) return null;
            const config = TYPE_CONFIG[type] || { label: type, labelHi: type, icon: BookOpen, color: 'text-gray-600' };
            const Icon = config.icon;

            return (
              <div key={type}>
                <div className="flex items-center gap-2 mb-2">
                  <Icon className={`w-4 h-4 ${config.color}`} />
                  <h2 className="text-sm font-semibold text-gray-700">
                    {config.label} <span className="text-gray-400 font-hindi text-xs">({config.labelHi})</span>
                  </h2>
                  <span className="text-xs text-gray-400 ml-auto">{items.length}</span>
                </div>
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={`${item.type}-${item.id}`} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-100">
                      <Link href={getLink(item.id, item.type)} className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">{formatName(item.id)}</p>
                      </Link>
                      <button
                        onClick={() => removeBookmark(item.id)}
                        className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center shrink-0 hover:bg-red-100 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-red-400" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </PageContainer>
  );
}
