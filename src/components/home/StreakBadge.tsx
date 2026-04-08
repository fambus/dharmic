'use client';

import { Flame, Trophy } from 'lucide-react';
import { useStreaks } from '@/hooks/useStreaks';
import { getStreakEmoji } from '@/lib/streaks';

export function StreakBadge() {
  const { streakData, isLoading } = useStreaks();

  if (isLoading || streakData.currentStreak === 0) return null;

  return (
    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200">
      <Flame className="w-3.5 h-3.5 text-amber-500" />
      <span className="text-xs font-semibold text-amber-700">
        {streakData.currentStreak} day streak
      </span>
      <span className="text-xs">{getStreakEmoji(streakData.currentStreak)}</span>
    </div>
  );
}
