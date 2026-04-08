'use client';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { getDayName, getDayNumber, getMonthName } from '@/lib/date-utils';
import type { FestivalSummary } from '@/data/festivals';

interface UpcomingEventsProps {
  festivals: FestivalSummary[];
}

export function UpcomingEvents({ festivals }: UpcomingEventsProps) {
  if (festivals.length === 0) {
    return null;
  }

  return (
    <div className="mt-4">
      <h3 className="text-sm font-semibold text-gray-800 mb-3">Upcoming</h3>
      <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 scroll-snap-x">
        {festivals.map((festival) => (
          <Link key={festival.id} href={`/festival/${festival.id}`}>
            <div
              className="flex-shrink-0 w-36 rounded-xl overflow-hidden border border-orange-100 bg-white"
            >
              <div
                className="h-16 flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${festival.gradient.from}22, ${festival.gradient.to}22)` }}
              >
                <div className="text-center">
                  <p className="text-xs text-gray-500">{getDayName(festival.date)}</p>
                  <p className="text-lg font-bold text-gray-800">{getDayNumber(festival.date)}</p>
                  <p className="text-[10px] text-gray-400">{getMonthName(festival.date)}</p>
                </div>
              </div>
              <div className="p-2.5">
                <p className="text-xs font-medium text-gray-800 truncate">{festival.nameEn}</p>
                <Badge variant={festival.type as any} className="mt-1 text-[9px] px-1.5 py-0">
                  {festival.type}
                </Badge>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
