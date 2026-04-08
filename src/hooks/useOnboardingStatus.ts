'use client';

import { useUserPreferences } from './useUserPreferences';

export function useOnboardingStatus() {
  const { preferences, isLoading } = useUserPreferences();
  return {
    isOnboarded: preferences?.isOnboarded ?? false,
    isLoading,
  };
}
