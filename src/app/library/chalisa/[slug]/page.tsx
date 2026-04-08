'use client';

import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Heart, Clock, Star } from 'lucide-react';
import { PageContainer } from '@/components/layout/PageContainer';
import { VerseDisplay } from '@/components/library/VerseDisplay';
import { ShareButton } from '@/components/ui/ShareButton';
import { Badge } from '@/components/ui/Badge';
import { getChalisaById } from '@/data/content/chalisas';
import { useBookmarks } from '@/hooks/useBookmarks';
import { cn } from '@/lib/utils';

export default function ChalisaDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const chalisa = getChalisaById(slug);
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarks();

  if (!chalisa) {
    return (
      <PageContainer>
        <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-600 mb-4">
          <ArrowLeft className="w-5 h-5" /> Back
        </button>
        <p className="text-gray-500 text-center mt-20">Chalisa not found</p>
      </PageContainer>
    );
  }

  const bookmarked = isBookmarked(chalisa.id);
  const toggleBookmark = () => {
    if (bookmarked) removeBookmark(chalisa.id);
    else addBookmark({ id: chalisa.id, type: 'chalisa' });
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
              title: `${chalisa.name} - ${chalisa.nameEn}`,
              text: `🙏 ${chalisa.name} (${chalisa.nameEn})\n\n${chalisa.doha[0]?.hindi || ''}\n\n— Dharmik App 🙏`,
            }}
          />
          <button onClick={toggleBookmark}>
            <Heart className={cn('w-6 h-6', bookmarked ? 'fill-red-500 text-red-500' : 'text-gray-400')} />
          </button>
        </div>
      </div>

      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold font-hindi text-gray-800">{chalisa.name}</h1>
        <p className="text-gray-500 mt-1">{chalisa.nameEn}</p>
        <Badge variant="jayanti" className="mt-2">
          {chalisa.deity.charAt(0).toUpperCase() + chalisa.deity.slice(1)}
        </Badge>
      </div>

      {/* Best Time & Benefits */}
      <div className="bg-white rounded-xl border border-orange-100 p-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="w-4 h-4 text-orange-500" />
          <span className="text-sm font-medium text-gray-800">Best Time</span>
        </div>
        <p className="text-sm text-gray-600 ml-6">{chalisa.bestTimeEn}</p>
        <div className="flex items-center gap-2 mt-3 mb-2">
          <Star className="w-4 h-4 text-orange-500" />
          <span className="text-sm font-medium text-gray-800">Benefits</span>
        </div>
        <ul className="ml-6 space-y-1">
          {chalisa.benefitsEn.map((b, i) => (
            <li key={i} className="text-sm text-gray-600">• {b}</li>
          ))}
        </ul>
      </div>

      {/* Doha */}
      <h3 className="text-sm font-semibold text-orange-600 mb-2">दोहा (Doha)</h3>
      <VerseDisplay verses={chalisa.doha} showControls={false} />

      {/* Chaupai */}
      <h3 className="text-sm font-semibold text-orange-600 mb-2 mt-6">चौपाई (Chaupai)</h3>
      <VerseDisplay verses={chalisa.chaupai} />

      {/* Closing Doha */}
      <h3 className="text-sm font-semibold text-orange-600 mb-2 mt-6">दोहा (Closing Doha)</h3>
      <VerseDisplay verses={chalisa.closingDoha} showControls={false} />
    </PageContainer>
  );
}
