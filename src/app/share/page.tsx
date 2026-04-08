'use client';

import { useState } from 'react';
import { Send, Copy, Check, RefreshCw, Sparkles } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Card } from '@/components/ui/Card';
import { getDailyBlessing, DAILY_BLESSINGS, type Blessing } from '@/lib/blessings';
import { getTodayDeity } from '@/lib/day-deity';
import { shareContent } from '@/lib/sharing';
import { cn } from '@/lib/utils';

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'morning', label: 'Morning' },
  { id: 'evening', label: 'Evening' },
  { id: 'motivational', label: 'Motivational' },
] as const;

export default function SharePage() {
  const dayDeity = getTodayDeity();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sharedId, setSharedId] = useState<string | null>(null);

  const todayBlessing = getDailyBlessing();

  const filteredBlessings = selectedCategory === 'all'
    ? DAILY_BLESSINGS
    : DAILY_BLESSINGS.filter(b => b.category === selectedCategory);

  const handleShare = async (blessing: Blessing) => {
    const success = await shareContent({
      title: 'Dharmik Blessing',
      text: blessing.shareText,
    });
    if (success) {
      setSharedId(blessing.id);
      setTimeout(() => setSharedId(null), 2000);
    }
  };

  const handleCopy = async (blessing: Blessing) => {
    try {
      await navigator.clipboard.writeText(blessing.shareText);
      setCopiedId(blessing.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // silent fail
    }
  };

  const handleWhatsAppShare = (blessing: Blessing) => {
    const encoded = encodeURIComponent(blessing.shareText);
    window.open(`https://wa.me/?text=${encoded}`, '_blank');
  };

  return (
    <PageContainer>
      <h1 className="text-lg font-bold text-gray-800 mb-1">Share Blessings</h1>
      <p className="text-sm text-gray-500 mb-4">Send daily blessings to your family & friends</p>

      {/* Today's Blessing - Featured */}
      <Card className="p-0 mb-5 overflow-hidden">
        <div
          className="px-4 py-3"
          style={{
            background: `linear-gradient(135deg, ${dayDeity.colorTheme.gradient.from}, ${dayDeity.colorTheme.gradient.to})`,
          }}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-white/80" />
            <span className="text-xs font-semibold text-white/90 uppercase tracking-wider">
              Today&apos;s Blessing
            </span>
          </div>
        </div>
        <div className="p-4">
          <p className="text-base font-hindi leading-relaxed text-gray-800 whitespace-pre-line mb-2">
            {todayBlessing.text}
          </p>
          <p className="text-sm text-gray-500 italic mb-4">{todayBlessing.textEn}</p>
          <div className="flex gap-2">
            <button
              onClick={() => handleWhatsAppShare(todayBlessing)}
              className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium py-2.5 rounded-xl transition-colors"
            >
              <Send className="w-4 h-4" />
              WhatsApp
            </button>
            <button
              onClick={() => handleShare(todayBlessing)}
              className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium py-2.5 rounded-xl transition-colors"
            >
              <Send className="w-4 h-4" />
              {sharedId === todayBlessing.id ? 'Shared!' : 'Share'}
            </button>
            <button
              onClick={() => handleCopy(todayBlessing)}
              className="w-11 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl transition-colors"
            >
              {copiedId === todayBlessing.id ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </Card>

      {/* Category Filters */}
      <div className="flex gap-2 mb-4 overflow-x-auto hide-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors',
              selectedCategory === cat.id
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Blessings List */}
      <div className="space-y-3">
        {filteredBlessings.map((blessing) => (
          <Card key={blessing.id} className="p-4">
            <p className="text-sm font-hindi leading-relaxed text-gray-800 whitespace-pre-line mb-1">
              {blessing.text}
            </p>
            <p className="text-xs text-gray-400 italic mb-3">{blessing.textEn}</p>
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wider text-gray-400 font-medium">
                {blessing.category}
              </span>
              <div className="flex gap-1.5">
                <button
                  onClick={() => handleWhatsAppShare(blessing)}
                  className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center hover:bg-green-100 transition-colors"
                >
                  <Send className="w-3.5 h-3.5 text-green-600" />
                </button>
                <button
                  onClick={() => handleShare(blessing)}
                  className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  <Send className="w-3.5 h-3.5 text-gray-500" />
                </button>
                <button
                  onClick={() => handleCopy(blessing)}
                  className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  {copiedId === blessing.id ? (
                    <Check className="w-3.5 h-3.5 text-green-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-gray-500" />
                  )}
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="text-center py-6">
        <p className="text-xs text-gray-400">More blessings coming soon</p>
      </div>
    </PageContainer>
  );
}
