'use client';

import { useState, useEffect, useCallback } from 'react';
import { UserPreferences } from '@/types';
import { getPreferences, setPreferences as storeSetPreferences } from '@/store/preferences';
import { syncPreferencesToCloud, syncNotificationsToCloud, pullPreferencesFromCloud } from '@/store/supabase-sync';
import { DEFAULT_PREFERENCES } from '@/lib/constants';

export function useUserPreferences() {
  const [preferences, setPreferencesState] = useState<UserPreferences>(DEFAULT_PREFERENCES as UserPreferences);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const localPrefs = getPreferences();
    setPreferencesState(localPrefs);
    setIsLoading(false);

    // If local is empty (not onboarded), try pulling from cloud (device migration)
    if (!localPrefs.isOnboarded) {
      pullPreferencesFromCloud().then(cloudPrefs => {
        if (cloudPrefs && cloudPrefs.isOnboarded) {
          storeSetPreferences(cloudPrefs);
          setPreferencesState(cloudPrefs);
        }
      });
    }
  }, []);

  const updatePreferences = useCallback((partial: Partial<UserPreferences>) => {
    storeSetPreferences(partial);
    setPreferencesState(prev => {
      const updated = { ...prev, ...partial };
      // Sync to Supabase in background
      syncPreferencesToCloud(updated);
      if (partial.notifications) {
        syncNotificationsToCloud(updated.notifications);
      }
      return updated;
    });
  }, []);

  const resetPreferences = useCallback(() => {
    storeSetPreferences(DEFAULT_PREFERENCES as UserPreferences);
    setPreferencesState(DEFAULT_PREFERENCES as UserPreferences);
  }, []);

  return { preferences, isLoading, updatePreferences, resetPreferences };
}
