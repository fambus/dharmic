'use client';

import Link from 'next/link';
import { ChevronRight, CalendarCheck, CalendarClock } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import type { FestivalSummary } from '@/data/festivals';

interface LastNextFestivalProps {
  lastFestival: FestivalSummary | null;
  nextFestival: FestivalSummary | null;
}

function daysAgo(dateStr: string): string {
  const diff = Math.floor(
    (new Date().getTime() - new Date(dateStr + 'T00:00:00').getTime()) / 86400000
  );
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  return `${diff} days ago`;
}

function daysUntil(dateStr: string): string {
  const diff = Math.floor(
    (new Date(dateStr + 'T00:00:00').getTime() - new Date().getTime()) / 86400000
  );
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  return `In ${diff} days`;
}

export function LastNextFestival({ lastFestival, nextFestival }: LastNextFestivalProps) {
  return (
    <div className="space-y-2">
      {lastFestival && (
        <Link href={`/festival/${lastFestival.id}`}>
          <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 hover:border-orange-200 transition-colors">
            <div className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center">
              <CalendarCheck className="w-4 h-4 text-gray-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-400">Last observance</p>
              <p className="text-sm font-medium text-gray-700 truncate">{lastFestival.nameEn}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[10px] text-gray-400">{daysAgo(lastFestival.date)}</p>
              <Badge variant={lastFestival.type as any} className="text-[9px] mt-0.5">{lastFestival.type}</Badge>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 shrink-0" />
          </div>
        </Link>
      )}
      {nextFestival && (
        <Link href={`/festival/${nextFestival.id}`}>
          <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-orange-100 hover:border-orange-300 transition-colors">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${nextFestival.gradient.from}20, ${nextFestival.gradient.to}20)` }}
            >
              <CalendarClock className="w-4 h-4 text-orange-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-orange-500 font-medium">Coming up</p>
              <p className="text-sm font-medium text-gray-700 truncate">{nextFestival.nameEn}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[10px] text-orange-500 font-medium">{daysUntil(nextFestival.date)}</p>
              <Badge variant={nextFestival.type as any} className="text-[9px] mt-0.5">{nextFestival.type}</Badge>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 shrink-0" />
          </div>
        </Link>
      )}
    </div>
  );
}
