'use client';

import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Heart } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { ShareButton } from '@/components/ui/ShareButton';
import { getKathaById } from '@/data/content/kathas';
import { useBookmarks } from '@/hooks/useBookmarks';
import { cn } from '@/lib/utils';

export default function KathaDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const katha = getKathaById(slug);
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarks();

  if (!katha) {
    return (
      <PageContainer>
        <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-600 mb-4">
          <ArrowLeft className="w-5 h-5" /> Back
        </button>
        <p className="text-gray-500 text-center mt-20">Katha not found</p>
      </PageContainer>
    );
  }

  const bookmarked = isBookmarked(katha.id);
  const toggleBookmark = () => {
    if (bookmarked) removeBookmark(katha.id);
    else addBookmark({ id: katha.id, type: 'katha' });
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
              title: `${katha.name} - ${katha.nameEn}`,
              text: `🙏 ${katha.name} (${katha.nameEn})\n\n${katha.sections[0]?.content?.substring(0, 100) || ''}...\n\n— Dharmik App 🙏`,
            }}
          />
          <button onClick={toggleBookmark}>
            <Heart className={cn('w-6 h-6', bookmarked ? 'fill-red-500 text-red-500' : 'text-gray-400')} />
          </button>
        </div>
      </div>

      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold font-hindi text-gray-800">{katha.name}</h1>
        <p className="text-gray-500 mt-1">{katha.nameEn}</p>
      </div>

      <div className="space-y-6">
        {katha.sections.map((section, i) => (
          <div key={i} className="bg-white rounded-xl border border-orange-100 p-4">
            <h3 className="font-semibold text-gray-800 mb-1 font-hindi">{section.title}</h3>
            <p className="text-xs text-orange-500 mb-3">{section.titleEn}</p>
            <p className="text-sm text-gray-600 leading-relaxed">{section.contentEn}</p>
            <div className="h-px bg-orange-50 my-3" />
            <p className="text-sm text-gray-700 leading-relaxed font-hindi">{section.content}</p>
          </div>
        ))}
      </div>
    </PageContainer>
  );
}
