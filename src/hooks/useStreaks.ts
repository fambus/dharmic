'use client';

import { useState, useEffect } from 'react';
import { getStreakData, recordVisit, type StreakData } from '@/lib/streaks';
import { syncStreakToCloud, pullStreakFromCloud } from '@/store/supabase-sync';

export function useStreaks() {
  const [streakData, setStreakData] = useState<StreakData>({
    currentStreak: 0,
    longestStreak: 0,
    lastVisitDate: '',
    totalDays: 0,
    milestones: [],
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const localData = getStreakData();

    // If no local streak data, try pulling from cloud first
    if (localData.totalDays === 0) {
      pullStreakFromCloud().then(cloudData => {
        if (cloudData && cloudData.totalDays > 0) {
          // Store cloud data locally, then record today's visit on top of it
          localStorage.setItem('dharmik_streaks', JSON.stringify(cloudData));
        }
        // Now record the visit (handles both fresh and restored data)
        const data = recordVisit();
        setStreakData(data);
        setIsLoading(false);
        syncStreakToCloud(data);
      });
    } else {
      const data = recordVisit();
      setStreakData(data);
      setIsLoading(false);
      // Sync to cloud
      syncStreakToCloud(data);
    }
  }, []);

  return { streakData, isLoading };
}
