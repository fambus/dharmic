'use client';

import Link from 'next/link';
import { Music, Sparkles, BookOpen } from 'lucide-react';
import type { DayDeity } from '@/lib/day-deity';

interface DeityOfDayProps {
  dayDeity: DayDeity;
}

export function DeityOfDay({ dayDeity }: DeityOfDayProps) {
  return (
    <div className="mt-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-2">
        {dayDeity.dayHi} — {dayDeity.deityHi} का दिन
      </h3>
      <div className="flex gap-2">
        <Link href={`/library/aarti/${dayDeity.suggestedAarti}`} className="flex-1">
          <div
            className="flex items-center gap-2 p-3 rounded-xl border transition-colors"
            style={{
              backgroundColor: `${dayDeity.colorTheme.primary}08`,
              borderColor: `${dayDeity.colorTheme.primary}20`,
            }}
          >
            <Music className="w-4 h-4" style={{ color: dayDeity.colorTheme.primary }} />
            <div className="min-w-0">
              <p className="text-xs font-medium text-gray-700">Today&apos;s Aarti</p>
              <p className="text-[10px] text-gray-400 truncate">{dayDeity.deityHi} आरती</p>
            </div>
          </div>
        </Link>
        <Link href={`/library/mantra/${dayDeity.suggestedMantra}`} className="flex-1">
          <div
            className="flex items-center gap-2 p-3 rounded-xl border transition-colors"
            style={{
              backgroundColor: `${dayDeity.colorTheme.primary}08`,
              borderColor: `${dayDeity.colorTheme.primary}20`,
            }}
          >
            <Sparkles className="w-4 h-4" style={{ color: dayDeity.colorTheme.primary }} />
            <div className="min-w-0">
              <p className="text-xs font-medium text-gray-700">Today&apos;s Mantra</p>
              <p className="text-[10px] text-gray-400 truncate">{dayDeity.shlokEn.substring(0, 20)}...</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
