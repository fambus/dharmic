'use client';

import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Heart, Share2 } from 'lucide-react';
import { FestivalBanner } from '@/components/festival/FestivalBanner';
import { FestivalTabs } from '@/components/festival/FestivalTabs';
import { VidhiSteps } from '@/components/festival/VidhiSteps';
import { SamagriChecklist } from '@/components/festival/SamagriChecklist';
import { FestivalTimings } from '@/components/festival/FestivalTimings';
import { Badge } from '@/components/ui/Badge';
import { getFestivalById } from '@/data/festivals';
import { getFestivalDetails } from '@/data/festivals/festival-details';
import { useBookmarks } from '@/hooks/useBookmarks';
import { shareContent } from '@/lib/sharing';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import type { VidhiStep, SamagriItem, FestivalTiming } from '@/types/festival';

// Default vidhi steps for festivals without detailed content
const defaultVidhiSteps: VidhiStep[] = [
  { step: 1, title: 'स्नान एवं शुद्धि', titleEn: 'Bath and Purification', description: 'प्रातःकाल उठकर स्नान करें और स्वच्छ वस्त्र धारण करें।', descriptionEn: 'Wake up early, take a bath and wear clean clothes.' },
  { step: 2, title: 'पूजा स्थान की तैयारी', titleEn: 'Prepare Puja Area', description: 'पूजा स्थान को साफ करें, चौकी पर लाल कपड़ा बिछाएं।', descriptionEn: 'Clean the puja area and spread a red cloth on the platform.' },
  { step: 3, title: 'कलश स्थापना', titleEn: 'Kalash Sthapana', description: 'जल से भरा कलश स्थापित करें, उस पर नारियल रखें।', descriptionEn: 'Place a water-filled kalash with a coconut on top.' },
  { step: 4, title: 'पूजन एवं अर्चना', titleEn: 'Worship and Archana', description: 'भगवान को फूल, अक्षत, चंदन, धूप और दीप अर्पित करें।', descriptionEn: 'Offer flowers, rice, sandalwood, incense and lamp to the deity.' },
  { step: 5, title: 'आरती एवं प्रसाद', titleEn: 'Aarti and Prasad', description: 'आरती करें और प्रसाद वितरित करें।', descriptionEn: 'Perform aarti and distribute prasad.' },
];

const defaultSamagri: SamagriItem[] = [
  { name: 'फूल', nameEn: 'Flowers', quantity: 'आवश्यकतानुसार', quantityEn: 'As needed', isEssential: true },
  { name: 'अगरबत्ती', nameEn: 'Incense sticks', quantity: '1 पैकेट', quantityEn: '1 packet', isEssential: true },
  { name: 'दीपक एवं तेल', nameEn: 'Lamp and oil', quantity: '1', quantityEn: '1', isEssential: true },
  { name: 'प्रसाद', nameEn: 'Prasad (sweets)', quantity: 'आवश्यकतानुसार', quantityEn: 'As needed', isEssential: true },
  { name: 'रोली/चंदन', nameEn: 'Roli/Sandalwood', quantity: 'थोड़ा', quantityEn: 'A little', isEssential: true },
  { name: 'अक्षत (चावल)', nameEn: 'Rice grains', quantity: 'एक मुट्ठी', quantityEn: 'A handful', isEssential: true },
];

const defaultTimings: FestivalTiming = {
  pujaTime: 'प्रातः 7:00 - 11:00 बजे',
  pujaTimeEn: 'Morning 7:00 - 11:00 AM',
  muhurat: 'सूर्योदय से दोपहर तक',
  muhuratEn: 'Sunrise to noon',
  duration: '1-2 घंटे',
  durationEn: '1-2 hours',
};

export default function FestivalDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const festival = getFestivalById(id);
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarks();

  if (!festival) {
    return (
      <div className="min-h-screen bg-[#FFF8F0] px-4 pt-4 pb-20">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-600 mb-4">
          <ArrowLeft className="w-5 h-5" /> Back
        </button>
        <p className="text-gray-500 text-center mt-20">Festival not found</p>
      </div>
    );
  }

  const bookmarked = isBookmarked(festival.id);
  const toggleBookmark = () => {
    if (bookmarked) removeBookmark(festival.id);
    else addBookmark({ id: festival.id, type: 'festival' });
  };

  const handleShare = () => {
    shareContent({
      title: `${festival.name} - ${festival.nameEn}`,
      text: `🙏 ${festival.name} (${festival.nameEn})\n📅 ${festival.date}\n\n— Shared via Dharmik 🙏`,
    });
  };

  const details = getFestivalDetails(festival.id);
  const festivalVidhiSteps = details?.vidhiSteps || defaultVidhiSteps;
  const festivalSamagri: SamagriItem[] = details?.samagriList.map(s => ({
    ...s,
    quantityEn: s.quantity,
  })) || defaultSamagri;
  const festivalTimings: FestivalTiming = details ? {
    pujaTime: details.timings.muhurat,
    pujaTimeEn: details.timings.muhuratEn,
    muhurat: details.timings.muhurat,
    muhuratEn: details.timings.muhuratEn,
    duration: details.timings.duration,
    durationEn: details.timings.durationEn,
  } : defaultTimings;

  const aboutContent = (
    <div>
      <h3 className="font-semibold text-gray-800 mb-2 font-hindi">{festival.name}</h3>
      {details ? (
        <>
          <p className="text-sm text-gray-700 leading-relaxed mb-2 font-hindi">{details.significance}</p>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">{details.significanceEn}</p>
        </>
      ) : (
        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          {festival.nameEn} is observed on {festival.date}
          {festival.endDate ? ` to ${festival.endDate}` : ''}.
          This is a {festival.type} associated with the deity {festival.deity}.
        </p>
      )}
      <div className="flex flex-wrap gap-2 mt-3">
        <Badge variant={festival.type as any}>{festival.type}</Badge>
        {festival.tags.map((tag) => (
          <Badge key={tag} variant="default">{tag}</Badge>
        ))}
      </div>
      <div className="mt-4 p-3 bg-orange-50 rounded-xl">
        <p className="text-xs text-gray-400 mb-1">Communities</p>
        <div className="flex flex-wrap gap-1">
          {festival.communities.map((c) => (
            <span key={c} className="text-xs bg-white px-2 py-0.5 rounded-full text-gray-600 border border-orange-100">
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  const vidhiContent = <VidhiSteps steps={festivalVidhiSteps} />;

  const mantrasContent = (
    <div className="space-y-3">
      <p className="text-sm text-gray-600 mb-4">
        Related aartis and mantras for this occasion:
      </p>
      <Link href="/library/aarti">
        <div className="p-3 bg-white rounded-xl border border-orange-100 hover:border-orange-300 transition-colors">
          <p className="text-sm font-medium text-orange-600">Browse Aartis →</p>
          <p className="text-xs text-gray-400 mt-0.5">Find the perfect aarti for this occasion</p>
        </div>
      </Link>
      <Link href="/library/mantra">
        <div className="p-3 bg-white rounded-xl border border-orange-100 hover:border-orange-300 transition-colors">
          <p className="text-sm font-medium text-orange-600">Browse Mantras →</p>
          <p className="text-xs text-gray-400 mt-0.5">Sacred chants for this festival</p>
        </div>
      </Link>
      <Link href="/library/chalisa">
        <div className="p-3 bg-white rounded-xl border border-orange-100 hover:border-orange-300 transition-colors">
          <p className="text-sm font-medium text-orange-600">Read Chalisa →</p>
          <p className="text-xs text-gray-400 mt-0.5">Devotional verses</p>
        </div>
      </Link>
    </div>
  );

  const timingsContent = <FestivalTimings timings={festivalTimings} />;

  const samagriContent = (
    <SamagriChecklist items={festivalSamagri} festivalId={festival.id} />
  );

  return (
    <div className="min-h-screen bg-[#FFF8F0] pb-20">
      {/* Header */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center"
          >
            <Share2 className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={toggleBookmark}
            className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center"
          >
            <Heart className={cn('w-5 h-5', bookmarked ? 'fill-red-500 text-red-500' : 'text-white')} />
          </button>
        </div>
      </div>

      {/* Banner */}
      <FestivalBanner
        name={festival.name}
        nameEn={festival.nameEn}
        type={festival.type}
        gradient={festival.gradient}
      />

      {/* Tabs */}
      <FestivalTabs
        about={aboutContent}
        vidhi={vidhiContent}
        mantras={mantrasContent}
        timings={timingsContent}
        samagri={samagriContent}
      />
    </div>
  );
}
