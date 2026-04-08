'use client';

import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Heart, RotateCcw } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { ShareButton } from '@/components/ui/ShareButton';
import { Badge } from '@/components/ui/Badge';
import { getMantraById } from '@/data/content/mantras';
import { useBookmarks } from '@/hooks/useBookmarks';
import { cn } from '@/lib/utils';
import { generateMantraShareText } from '@/lib/sharing';

export default function MantraDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const mantra = getMantraById(slug);
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarks();

  if (!mantra) {
    return (
      <PageContainer>
        <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-600 mb-4">
          <ArrowLeft className="w-5 h-5" /> Back
        </button>
        <p className="text-gray-500 text-center mt-20">Mantra not found</p>
      </PageContainer>
    );
  }

  const bookmarked = isBookmarked(mantra.id);
  const toggleBookmark = () => {
    if (bookmarked) removeBookmark(mantra.id);
    else addBookmark({ id: mantra.id, type: 'mantra' });
  };

  return (
    <PageContainer>
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-600">
          <ArrowLeft className="w-5 h-5" /> Back
        </button>
        <div className="flex items-center gap-2">
          <ShareButton
            content={{
              title: `${mantra.name} - ${mantra.nameEn}`,
              text: generateMantraShareText(mantra.name, mantra.text.hindi, mantra.text.meaning),
            }}
          />
          <button onClick={toggleBookmark}>
            <Heart className={cn('w-6 h-6', bookmarked ? 'fill-red-500 text-red-500' : 'text-gray-400')} />
          </button>
        </div>
      </div>

      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold font-hindi text-gray-800">{mantra.name}</h1>
        <p className="text-gray-500 mt-1">{mantra.nameEn}</p>
        <Badge variant="ekadashi" className="mt-2">
          {mantra.deity.charAt(0).toUpperCase() + mantra.deity.slice(1)}
        </Badge>
      </div>

      {/* Mantra Text */}
      <div className="bg-white rounded-2xl border border-orange-100 p-6 text-center mb-6">
        <p className="text-xl font-hindi leading-relaxed text-gray-800 whitespace-pre-line">
          {mantra.text.hindi}
        </p>
        <div className="h-px bg-orange-100 my-4" />
        <p className="text-sm italic text-gray-600 leading-relaxed whitespace-pre-line">
          {mantra.text.transliteration}
        </p>
        <div className="h-px bg-orange-100 my-4" />
        <p className="text-sm text-gray-500 leading-relaxed">{mantra.text.meaning}</p>
      </div>

      {/* Jaap Count */}
      <div className="bg-orange-50 rounded-xl p-4 flex items-center gap-3 mb-4">
        <RotateCcw className="w-5 h-5 text-orange-500" />
        <div>
          <p className="text-xs text-gray-400">Recommended Jaap Count</p>
          <p className="text-lg font-bold text-orange-600">{mantra.jaapCount} times</p>
        </div>
      </div>

      {/* Purpose */}
      <div className="bg-white rounded-xl border border-orange-100 p-4">
        <p className="text-xs text-gray-400 mb-1">Purpose</p>
        <p className="text-sm text-gray-700">{mantra.purposeEn}</p>
        <p className="text-sm text-gray-500 font-hindi mt-1">{mantra.purpose}</p>
      </div>
    </PageContainer>
  );
}
