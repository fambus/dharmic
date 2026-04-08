'use client';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import type { FestivalSummary } from '@/data/festivals';

interface FestivalHeroCardProps {
  festival: FestivalSummary | null;
  nextFestival?: FestivalSummary | null;
}

export function FestivalHeroCard({ festival, nextFestival }: FestivalHeroCardProps) {
  if (!festival) {
    return (
      <div className="rounded-2xl p-6 text-center bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100">
        <p className="text-3xl mb-2">{'\uD83D\uDE4F'}</p>
        <p className="text-gray-600 text-sm">No special occasion today</p>
        {nextFestival && (
          <p className="text-xs text-orange-500 mt-2">
            Next: <span className="font-medium">{nextFestival.nameEn}</span> on {nextFestival.date}
          </p>
        )}
      </div>
    );
  }

  return (
    <Link href={`/festival/${festival.id}`}>
      <div
        className="rounded-2xl p-5 text-white relative overflow-hidden min-h-[140px] flex flex-col justify-between shadow-lg"
        style={{
          background: `linear-gradient(135deg, ${festival.gradient.from}, ${festival.gradient.to})`,
        }}
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10">
          <Badge variant={festival.type as any} className="bg-white/20 text-white border-0 mb-2">
            {festival.type.charAt(0).toUpperCase() + festival.type.slice(1)}
          </Badge>
          <h2 className="text-2xl font-bold font-hindi">{festival.name}</h2>
          <p className="text-white/90 text-sm mt-0.5">{festival.nameEn}</p>
        </div>

        <div className="flex items-center gap-1 text-white/80 text-xs mt-3 relative z-10">
          <span>View details</span>
          <ChevronRight className="w-3 h-3" />
        </div>
      </div>
    </Link>
  );
}
