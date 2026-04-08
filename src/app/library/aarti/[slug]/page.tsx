'use client';

import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Heart } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { VerseDisplay } from '@/components/library/VerseDisplay';
import { ShareButton } from '@/components/ui/ShareButton';
import { Badge } from '@/components/ui/Badge';
import { getAartiById } from '@/data/content/aartis';
import { useBookmarks } from '@/hooks/useBookmarks';
import { cn } from '@/lib/utils';
import { generateAartiShareText } from '@/lib/sharing';

export default function AartiDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const aarti = getAartiById(slug);
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarks();

  if (!aarti) {
    return (
      <PageContainer>
        <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-600 mb-4">
          <ArrowLeft className="w-5 h-5" /> Back
        </button>
        <p className="text-gray-500 text-center mt-20">Aarti not found</p>
      </PageContainer>
    );
  }

  const bookmarked = isBookmarked(aarti.id);

  const toggleBookmark = () => {
    if (bookmarked) {
      removeBookmark(aarti.id);
    } else {
      addBookmark({ id: aarti.id, type: 'aarti' });
    }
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
              title: `${aarti.name} - ${aarti.nameEn}`,
              text: generateAartiShareText(aarti.name, aarti.nameEn, aarti.verses[0]?.hindi || ''),
            }}
          />
          <button onClick={toggleBookmark}>
            <Heart
              className={cn('w-6 h-6', bookmarked ? 'fill-red-500 text-red-500' : 'text-gray-400')}
            />
          </button>
        </div>
      </div>

      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold font-hindi text-gray-800">{aarti.name}</h1>
        <p className="text-gray-500 mt-1">{aarti.nameEn}</p>
        <Badge variant="festival" className="mt-2">
          {aarti.deity.charAt(0).toUpperCase() + aarti.deity.slice(1)}
        </Badge>
      </div>

      <VerseDisplay verses={aarti.verses} />
    </PageContainer>
  );
}
